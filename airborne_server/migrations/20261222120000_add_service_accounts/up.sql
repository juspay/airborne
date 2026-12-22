-- A service account maps an OAuth client registered in the identity provider
-- (client_credentials grant) to an Airborne identity. Tokens are issued by the
-- identity provider; Airborne only resolves the token's client ID claim
-- (azp / client_id / cid) to `email`, which is the authorization subject.
-- No secrets are stored here.
CREATE TABLE hyperotaserver.service_accounts (
    client_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL DEFAULT '',
    organisation TEXT NOT NULL,
    created_by TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organisation, name)
);
