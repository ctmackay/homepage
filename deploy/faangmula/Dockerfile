FROM golang:1.23-alpine AS builder
WORKDIR /src
COPY . .
RUN if [ -f go.mod ]; then go build -o /out/faangmula ./...; else printf '#!/bin/sh\nprintf "Faangmula service placeholder\n"\n' > /out/faangmula && chmod +x /out/faangmula; fi

FROM alpine:3.20
WORKDIR /app
COPY --from=builder /out/faangmula /app/faangmula
EXPOSE 8080
CMD ["/app/faangmula"]
