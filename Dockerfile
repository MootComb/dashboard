FROM golang:1.27-alpine

WORKDIR /app

COPY app/ ./

RUN go mod download && \
    go mod tidy

HEALTHCHECK --interval=60s --timeout=10s --start-period=10s --retries=3 \
    CMD wget --no-check-certificate -qO- https://127.0.0.1:8080/health && exit 0 || exit 1
    
EXPOSE 8080

CMD CGO_ENABLED=0 GOOS=linux \
    go build \
    -trimpath \
    -buildvcs=false \
    -ldflags="-s -w -buildid=" \
    -tags="netgo,osusergo,static_build" \
    -gcflags="all=-l=4" \
    -o dashboard . && \
     ./dashboard
