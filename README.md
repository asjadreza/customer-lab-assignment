# Segment Builder React Application

A React application for building and saving user segments with dynamic schema selection.

## Features

- **Save Segment Button**: Main page with a "Save segment" button
- **Modal Popup**: Opens when the save segment button is clicked
- **Segment Name Input**: Text input for entering segment name
- **Dynamic Schema Selection**: Dropdown with predefined schema options
- **Add New Schema**: Ability to add multiple schemas dynamically
- **Schema Management**: Remove and modify selected schemas
- **Data Submission**: Sends data to webhook endpoint in specified format

## Schema Options

The application includes the following schema options:
- First Name (first_name)
- Last Name (last_name)
- Gender (gender)
- Age (age)
- Account Name (account_name)
- City (city)
- State (state)

## Data Format

When saving a segment, the application sends data in the following format:

```json
{
  "segment_name": "last_10_days_blog_visits",
  "schema": [
    {"first_name": "First name"},
    {"last_name": "Last name"}
  ]
}
```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Get Webhook URL**:
   - Visit [webhook.site](https://webhook.site/)
   - Copy your unique webhook URL
   - Update the webhook URL in `src/components/SegmentModal.js`

3. **Start the Application**:
   ```bash
   npm start
   ```

4. **Open Browser**:
   - Navigate to `http://localhost:3000`

## Usage

1. Click the "Save segment" button on the main page
2. Enter a segment name in the text input
3. Select schemas from the "Add schema to segment" dropdown
4. Click "+ Add new schema" to add the selected schema
5. Repeat steps 3-4 to add more schemas
6. Click "Save the Segment" to submit the data
7. The data will be sent to your webhook URL

## Project Structure

```
src/
├── components/
│   ├── SegmentModal.js      # Main modal component
│   └── SegmentModal.css     # Modal styles
├── App.js                   # Main application component
├── App.css                  # Application styles
├── index.js                 # Application entry point
└── index.css                # Global styles
```

## Technologies Used

- React 18
- CSS3
- Axios API for HTTP requests

## Notes

- The application prevents duplicate schema selection
- Form validation ensures segment name and at least one schema are provided
- The modal can be closed by clicking the back button or cancel button
- All selected schemas can be modified or removed before saving
