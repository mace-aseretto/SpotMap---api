import mongoose from "mongoose";

const spotSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true

        },


        location: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: ["street", "skatepark", "other"]
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        image: {
    type: String,
    trim: true,
    default: ""
},


    },
    {
        timestamps: true
    }
);

const Spot = mongoose.model("Spot", spotSchema);

export default Spot; 