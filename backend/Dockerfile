# builder: use a standard OpenJDK 17 image and install Maven
FROM openjdk:17 AS builder
WORKDIR /app

# Install maven
RUN apt-get update \
 && apt-get install -y maven --no-install-recommends \
 && rm -rf /var/lib/apt/lists/*

# Copy and build
COPY pom.xml .
COPY src ./src
RUN mvn -B -DskipTests package

# runtime image
FROM openjdk:17
WORKDIR /app
COPY --from=builder /app/target/smart-utility-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
