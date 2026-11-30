import mongoose from "mongoose";


const userSchema =  new mongoose.Schema(
    {
      username: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 30

      },
       email: {
        type: String,
        required: true,
         unique: true,
        lowercase: true,
        trim: true,
         match: [/^\S+@\S+\.\S+$/]
    },

     password: {
        type: String,
        required: true,
        select: false
    },
     
    role: {
      type: String, 
      enum: ["user", "admin"],
      default: "user"
    }
  },
     
    {
    timestamps: true
  }
);

userSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  }
});


const User= mongoose.model("User", userSchema);

export default User;