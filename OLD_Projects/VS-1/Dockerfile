# Specify the base image with Node.js
FROM node:18

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package.json package-lock.json /app/

# Install dependencies
RUN npm install

# Copy the rest of the application code to the container
COPY . /app/

# Expose a port (if your Node.js application listens on a specific port)
EXPOSE 3000

# Start the Node.js application
CMD [ "node", "vts.mjs" ]
