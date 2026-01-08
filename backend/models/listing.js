import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ListingSchema = new Schema({
  title: {
    type: String,
    required: [true, "title is empty"],
    minlength: [3, "Title too short"],
    maxlength: [140, "Title too long"],
    index: true, //helps text searches / filters
  },

  description: {
    type: String,
    required: [true, "Description is must"],
  },

  image: {
    filename: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      set: (v) =>
        v === ""
          ? "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          : v,
    },
  },

  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [0, "Price must be above 5000"],
  },

  location: {
    type: String,
    required: [true, "location Name is required"],
  },

  country: {
    type: String,
    required: [true, "Country is required"],
  },
});


const Listing = mongoose.model("listing", ListingSchema);
export default Listing;
