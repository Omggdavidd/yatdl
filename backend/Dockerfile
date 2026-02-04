# backend/Dockerfile
# syntax=docker/dockerfile:1.6

##########
# Build
##########
FROM gradle:8.5-jdk17 AS build
WORKDIR /app

# Copy Gradle wrapper + config
COPY gradle/wrapper/ gradle/wrapper/
COPY gradlew gradlew.bat ./
COPY build.gradle ./
## Normalize line endings (remove CR) and ensure the Gradle wrapper script is executable
# This addresses Windows line-ending / execute-bit issues that cause "./gradlew: not found"
RUN sed -i 's/\r$//' ./gradlew && chmod +x ./gradlew
RUN --mount=type=cache,target=/home/gradle/.gradle ./gradlew --no-daemon --version

# Copy source
COPY src src

# Run tests + generate JaCoCo report + build jar
RUN --mount=type=cache,target=/home/gradle/.gradle \
    ./gradlew --no-daemon clean test jacocoTestReport bootJar

##########
# Extracting Jacoco Report
##########
FROM alpine:latest AS test-results
WORKDIR /reports

# Copy JaCoCo test reports
# Uncomment to see JaCoCo report in Docker directory
# COPY --from=build /app/build/reports/jacoco/test/ ./jacoco/

##########
# Runtime
##########
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

# Copy only the jar file - no test reports in production
COPY --from=build /app/build/libs/rfae-app-1.0.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
