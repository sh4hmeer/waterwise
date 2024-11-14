# Use an official Python runtime as a parent image
FROM python:3.9-slim

# Set the working directory in the container
WORKDIR /usr/app/

COPY requirements.txt .
# Install mysql-connector-python and cron
RUN pip install -r requirements.txt && \
    apt-get update && \
    apt-get -y install --no-install-recommends cron && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Copy the Python script and the cron job file into the container
COPY script.py .

# These next lines set up a cron job to
# run the script every 24 hours.
# not necessary for testing but useful
# for deployment.

COPY cron /etc/cron.d/cron

# # Give execution rights on the cron job
RUN chmod 0644 /etc/cron.d/cron

# # Apply cron job
RUN crontab /etc/cron.d/cron

# # Create a log file to store the output from the cron job
RUN touch /var/log/cron.log

# # Run the command on container startup
CMD cron && tail -f /var/log/cron.log
