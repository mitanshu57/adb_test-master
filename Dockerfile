# set base image (host OS)
FROM python:3.8

RUN rm /bin/sh && ln -s /bin/bash /bin/sh

RUN apt-get -y update
RUN apt-get install -y curl nano wget nginx git

# NOTE: The MongoDB server runs in its own `mongo` container (official mongo:4.4
# image, see docker-compose.yml). The api/app containers only need the pymongo
# client (installed via requirements.txt), so the mongodb-org server is not
# installed here. This also keeps the image arm64-native (MongoDB ships no
# arm64 .deb for Debian).

# Install Node 16 (via NodeSource) and Yarn.
# react-scripts 4.0.1 does not run on Node 17+, and Debian's apt `yarn` package
# pulls in Node 18 as a dependency, so we install Node 16 explicitly and add
# yarn through npm.
RUN curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
RUN apt-get install -y nodejs
RUN npm install -g yarn

# pip already ships with the python:3.8 base image; just make sure it is current.
RUN python -m pip install --upgrade pip


ENV ENV_TYPE staging
ENV MONGO_HOST mongo
ENV MONGO_PORT 27017
##########

ENV PYTHONPATH=$PYTHONPATH:/src/

# copy the dependencies file to the working directory
COPY src/requirements.txt .

# install dependencies
RUN pip install -r requirements.txt
