import mongoose from "mongoose"

try {
    mongoose.connect("mongodb+srv://virdamahavir7:fZmwIVce3p9eja7J@cluster0.iz30nbi.mongodb.net/?appName=Cluster0")
    .then(() => {console.log("Mongo Connected !!")})
    
} catch (error) {
    console.log(error)
}

