# Copyright 2025 Juspay Technologies
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#    http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

# Production build stage
FROM rust:1.89-bookworm as builder
WORKDIR /app
COPY . .
RUN echo "Building with cargo" && ls -la

WORKDIR /app/airborne_server
RUN cargo install diesel_cli --no-default-features --features postgres

RUN cargo build --release
RUN ls -la /app/target/release/

# Final production image
FROM ubuntu:26.04 AS prod
RUN apt-get update && \
    apt-get upgrade -y --no-install-recommends && \
    apt-get install -y --no-install-recommends ca-certificates curl libpq5 && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=builder /app/target/release/airborne_server /app/airborne_server
COPY --from=builder /usr/local/cargo/bin/diesel /usr/local/bin/diesel
COPY airborne_server/superposition-default-configs.json /app/superposition-default-configs.json
CMD ["/app/airborne_server"]
