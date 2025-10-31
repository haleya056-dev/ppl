FROM ruby:3.2-alpine
RUN apk add --no-cache build-base sqlite-dev
WORKDIR /app
COPY Gemfile* ./
RUN bundle install
COPY . .
EXPOSE 3000
CMD ["./beef"]
