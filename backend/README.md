## Setup Instructions

1. Clone the repo
```bash
git clone https://github.com/SSCastanedaC/hometap-backend.git
```
2. Navigate to the backend folder and install dependencies
```bash
cd backend
poetry install
```
3. Configure environment variables copying `.env` file into root
4. Start the development server 
```bash
poetry run python manage.py runserver
```
5. Execute test 
``` bash
poetry run python manage.py test
```

## Design Choices

Following the starter template provided, the software was designed following a n-layered architecture considering good practices and design principles, while keeping scalability and maintainability in mind. As summary, the following features were implemented:

- **PropertyProvider**: A class that handles the communication with the external API.
- **PropertyAdapter**: An abstract class that defines the interface for the adapters.
- **ProviderAdapters**: A set of adapters that handles the response from the different providers.
- **PropertySchema**: A Pydantic model that defines the structure of the response.

This architecture allows us to easily add new providers by creating a new adapter class that implements the `PropertyAdapter` interface.

## Improvement Opportunities

- Add async support to the PropertyProvider class to handle multiple requests concurrently using libraries like **asyncio**
- Add authentication to secure the API using **JWT**
- Add logging to track the errors and warnings using **logging**
- Add caching to reduce the number of API calls using **redis**

## Usage of AI

- Code refactoring
- Code auto-completion
- Code analysis and quality
- Documentation


