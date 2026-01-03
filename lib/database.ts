import { MongoClient} from "mongodb";

if(!process.env.MONGODB_URI){
    throw new Error("MongoDB connection URI is not defined in environment variables")
}

const client = new MongoClient(process.env.MONGODB_URI);
const clientpromise = client.connect();

export default clientpromise;