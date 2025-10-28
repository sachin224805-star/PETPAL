const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI is not set in environment. Aborting DB connection.');
    return;
  }

  try {
    // Use new URL parser and unified topology for modern MongoDB drivers
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      // useCreateIndex and useFindAndModify are no longer supported options in recent mongoose
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    // In production you might want to exit process so a process manager restarts it
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

module.exports = connectDB;

/*
  Notes: To connect to MongoDB Atlas, set the environment variable MONGO_URI to a connection
  string of the form:

    mongodb+srv://<username>:<password>@cluster0.abcd.mongodb.net/<dbname>?retryWrites=true&w=majority

  Example (don't commit credentials):

    MONGO_URI="mongodb+srv://myUser:myPassword@cluster0.xyz.mongodb.net/petpal?retryWrites=true&w=majority"

  Keep credentials secret. Render, Vercel, and similar providers allow you to set env vars in the dashboard.
*/
