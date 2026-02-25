FROM node:20-slim
WORKDIR /app
# Install dependencies
COPY package.json yarn.lock* ./
RUN yarn install
# Copy project files
COPY . .
# Expose port
EXPOSE 5173
# Start development server
CMD ["yarn", "dev", "--host", "0.0.0.0"]