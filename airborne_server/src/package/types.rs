use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Package {
    pub index: String,
    pub tag: Option<String>,
    pub version: i32,
    pub files: Vec<String>,
    /// The file set versions this package was built from
    #[serde(default)]
    pub file_sets: Vec<PackageFileSet>,
}

/// One file set version a package was built from, with its file keys.
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct PackageFileSet {
    pub name: String,
    pub version: i32,
    pub files: Vec<String>,
}

/// Reference to a file set version, as supplied by the caller.
#[derive(Debug, Deserialize, Clone)]
pub struct FileSetRef {
    pub name: String,
    pub version: i32,
}

#[derive(Debug, Deserialize)]
pub struct CreatePackageInput {
    pub index: String,
    pub tag: Option<String>,
    /// Individually chosen files (file keys)
    pub files: Vec<String>,
    /// File sets whose files are included, pinned to a set version
    #[serde(default, deserialize_with = "file_sets_from_list_or_json_string")]
    pub file_sets: Option<Vec<FileSetRef>>,
}

/// Accept `file_sets` as a JSON array, or as a string holding that array:
/// the generated CLI sends document fields as a JSON string.
fn file_sets_from_list_or_json_string<'de, D>(
    deserializer: D,
) -> Result<Option<Vec<FileSetRef>>, D::Error>
where
    D: serde::Deserializer<'de>,
{
    #[derive(Deserialize)]
    #[serde(untagged)]
    enum ListOrJson {
        List(Vec<FileSetRef>),
        Json(String),
    }
    match Option::<ListOrJson>::deserialize(deserializer)? {
        None => Ok(None),
        Some(ListOrJson::List(sets)) => Ok(Some(sets)),
        Some(ListOrJson::Json(text)) => serde_json::from_str(&text)
            .map(Some)
            .map_err(serde::de::Error::custom),
    }
}

#[derive(Debug, Deserialize)]
pub struct GetPackageQuery {
    pub package_key: String,
}

#[derive(Deserialize)]
pub struct ListPackageQuery {
    pub search: Option<String>,
}

#[cfg(test)]
mod tests {
    use super::*;

    fn parse(body: &str) -> Result<CreatePackageInput, serde_json::Error> {
        serde_json::from_str(body)
    }

    fn names_and_versions(input: &CreatePackageInput) -> Option<Vec<(String, i32)>> {
        input
            .file_sets
            .as_ref()
            .map(|sets| sets.iter().map(|s| (s.name.clone(), s.version)).collect())
    }

    #[test]
    fn file_sets_as_an_array_are_accepted() {
        let input =
            parse(r#"{"index":"i@version:1","files":[],"file_sets":[{"name":"a","version":2}]}"#)
                .unwrap();
        assert_eq!(names_and_versions(&input), Some(vec![("a".to_string(), 2)]));
    }

    #[test]
    fn file_sets_as_a_json_string_are_accepted() {
        // The generated CLI sends document fields as a JSON string.
        let input = parse(
            r#"{"index":"i@version:1","files":[],"file_sets":"[{\"name\":\"a\",\"version\":2}]"}"#,
        )
        .unwrap();
        assert_eq!(names_and_versions(&input), Some(vec![("a".to_string(), 2)]));
    }

    #[test]
    fn missing_or_null_file_sets_are_none() {
        assert_eq!(
            names_and_versions(&parse(r#"{"index":"i@version:1","files":[]}"#).unwrap()),
            None
        );
        assert_eq!(
            names_and_versions(
                &parse(r#"{"index":"i@version:1","files":[],"file_sets":null}"#).unwrap()
            ),
            None
        );
    }

    #[test]
    fn a_string_that_is_not_a_file_set_list_is_rejected() {
        assert!(parse(r#"{"index":"i@version:1","files":[],"file_sets":"not json"}"#).is_err());
        assert!(
            parse(r#"{"index":"i@version:1","files":[],"file_sets":"{\"name\":\"a\"}"}"#).is_err()
        );
    }
}
