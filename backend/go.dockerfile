# dockerize the Go backend

FROM golang:1.25-alpine

WORKDIR /app

# install git
RUN apk add --no-cache git

COPY go.mod go.sum ./

# download and install dependencies
RUN go mod download

COPY . .

# Build the go app
RUN go build -o api . 

# Expose port 8000 to the outside world
EXPOSE 8000

CMD ["./api"]