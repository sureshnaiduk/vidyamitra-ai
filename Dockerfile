# Stage 1: Build & Publish ASP.NET Core 8 app
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish "VidyaMitraAI.csproj" -c Release -o /app/publish

# Stage 2: Lightweight runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_ENVIRONMENT=Production
ENTRYPOINT ["dotnet", "VidyaMitraAI.dll"]