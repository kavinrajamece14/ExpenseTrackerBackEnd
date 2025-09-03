const express = require('express');
const app = express();
app.use(express.json())
const cors = require('cors');
app.use(cors())
const mongoose = require('mongoose');
PORT = 5555;

mongoose.connect('mongodb+srv://kavinrajamece_db_user:Kavin%40123@cluster0.tdldlj2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(()=>{
        console.log("Connecting to MongoDB");
    })
    .catch((error)=>{
        console.log(error);
    })
const ExpenseTrackerSchemma = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    amount : {
        type : Number,
        required : true
    }
})    
const Expense = mongoose.model("Expense_Tracker",ExpenseTrackerSchemma);
app.post("/post",async(req,res)=>{
    try{
        const{title,amount} = req.body;
        const NewExpense = new Expense({title,amount});
        await NewExpense.save();
        res.json({message:"Expense Created",Expense:NewExpense});
    }
    catch(error){
        res.send({message:"Error Creating Expense",error:error.message});
    }
})
app.get("/get", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json({ message: "Expenses fetched successfully", expenses });
  } catch (error) {
    res.json({ message: "Error fetching expenses", error: error.message });
  }
});
app.delete("/delete/:id",async (req,res)=>{
    try {
        const{id}=req.params;
       const deletedData = await Expense.findByIdAndDelete(id);
        res.json({message:"Expense deleted successfully",deletedData});
    } catch (error) {
        res.json({message:"Error deleting expense",error:error.message})
    }
})
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})

