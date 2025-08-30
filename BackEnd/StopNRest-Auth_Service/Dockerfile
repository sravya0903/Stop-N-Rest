FROM openjdk:21-jdk-slim
WORKDIR /app
COPY target/*-SNAPSHOT.jar ./         
RUN mv *.jar authservice.jar          
EXPOSE 8081
ENTRYPOINT ["java","-jar","/app/authservice.jar"]
