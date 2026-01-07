import IncomeModel from "../models/incomeSchema.js";

const addIncome = async(req,res)=>{
   const userId=req.user?.id

   const {title,amount,income,category,description,date}=req.body;

   const parsedAmount=Number(amount)

   try {
     if(!title || !amount || !income || !category ||!description ||!date){
        return res.status(400).json({message:"All fields are required"})
     }
     
     if(isNaN(parsedAmount)|| parsedAmount<=0){
        return res.status(400).json({success:false,message:"Amount must be a positive integer"})
     }

     const newIncome= new IncomeModel({
        userId,
        title,
        amount,
        category,
        description,
        date,
        income
     })

     await newIncome.save()
     res.status(200).json({success:true,message:"Income Added",data:newIncome})

   } catch (error) {
     console.log(error)
     res.status(500).json({success:false,message:"Internal server Error"})
   }

}
const deleteIncome= async(req,res)=>{

    const {id}=req.params;

    try {
        const income= await IncomeModel.findByIdAndDelete(id)
        if (!income) {
            return res.status(404).json({success:false,message:"Income not found"})
        }
        return res.status(200).json({success:true,message:"Income Deleted",income})

    } catch (error) {
        console.log(error)
     res.status(500).json({success:false,message:"Internal server Error"})
    }
}
const updateIncome=async(req,res)=>{
    const {id}=req.params;
    const {title,amount,income,category,description,date}=req.body;
   try {
    const incomeUpdating = await IncomeModel.findById(id)
    if(!incomeUpdating){
        return res.status(404).json({success:false,message:"Income not found to update"})
    }

    income.title=title || income.title
    expense.amount=amount || expense.amount;
    expense.category=category || expense.category;
    expense.description=description || expense.description;
    expense.date=date || expense.date;
    expense.income=income || expense.income;

    await income.save()

    res.status(200).json({success:true,message:"Income Updated ", data:expense})

   } catch (error) {
    console.log(error)
     res.status(500).json({success:false,message:"Internal server Error"})
   }
}
const getIncome= async(req,res)=>{
    try {
        const userId=req.user?.id
        const income=await IncomeModel.find({userId:userId})
        if(!income){
            return res.status(404).json({success:false,message:"Income not found"})
        }
        res.status(200).json({success:true,data:income})

    } catch (error) {
         console.log(error)
     res.status(500).json({success:false,message:"Internal server Error"})
    }
}

export {addIncome, deleteIncome,updateIncome,getIncome}