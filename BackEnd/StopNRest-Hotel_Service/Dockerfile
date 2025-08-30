FROM openjdk:21-jdk-slim
WORKDIR /app
COPY target/*-SNAPSHOT.jar ./         
RUN mv *.jar hotelservice.jar          
EXPOSE 8082
ENTRYPOINT ["java","-jar","/app/hotelservice.jar"]
