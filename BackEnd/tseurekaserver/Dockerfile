FROM openjdk:21-jdk-slim
WORKDIR /app
COPY target/*-SNAPSHOT.jar ./
RUN mv *.jar eurekaserver.jar
EXPOSE 8761
ENTRYPOINT ["java", "-jar", "/app/eurekaserver.jar"]
