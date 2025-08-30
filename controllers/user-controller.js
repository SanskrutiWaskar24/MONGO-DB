const {UserModel, BookModel } = require("../models/index");

exports.getAllUsers = async (req, res) => {
    const users = await UserModel.find();

    if(users.length===0){
        return res.status(404).json({
            success:false,
            message:"no user found"
        })
    }

    return res.status(200).json({
        success:true,
        message:"all user found",
        data:users
    })
}

exports.getSingleUserById = async (req,res)=> {
    const {id} = req.params;
    const user = await UserModel.findById({_id:id});
    if(!user){
        return res.status(404).json({
            success:false,
            message:"user not found"
        })
    }
    return res.status(200).json({
        success:true,
        message:"user found",
        data:user
    })
}


exports.createNewUser = async (req,res)=>{
    const {id, name, surname, email,subscriptionType, subscriptionDate} = req.body;
    
    const newUser = await UserModel.create({
        name, surname, email,subscriptionType, subscriptionDate
    });

    const users = await UserModel.find();
    return res.status(201).json({
        success:true,
        message:"created a user successfully...",
        data:users
    })
}

exports.updateUserData = async (req,res)=>{
    const {id} = req.params;
    const {data} = req.body;

    const userUpdated = await UserModel.findOneAndUpdate(
        {_id:id},
        {$set:{
            ...data,
        }},
        {new:true,}
    )
    const users = await UserModel.find();
    return res.status(200).json({
        success:true,
        message:"user data updated successfully...",
        data:users
    })
}

exports.deleteUser = async (req,res)=> {
    const {id} = req.params;
    const user = await UserModel.deleteOne({_id:id});
    const users = await UserModel.find();

    if(!user){
        return res.status(404).json({
            success:false,
            message:"user doesnot exist..."
        })
    }
    return res.status(200).json({
        success:true,
        message:"user deleted successfully...",
        data:users
    })
}


exports.getSubscriptionDetailsById = async (req, res)=>{
  const { id } = req.params;
  // find({_id:id})
  const user = await UserModel.findById(id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User With The ID Didnt Exist",
    });
  }

  const getDateInDays = (data = "") => {
    let date;
    if (data === "") {
      date = new Date();
    } else {
      date = new Date(data);
    }
    let days = Math.floor(date / (1000 * 60 * 60 * 24));
    return days;
  };

  const subscriptionType = (date) => {
    if (user.subscriptionType === "Basic") {
      date = date + 90;
    } else if (user.subscriptionType === "Standard") {
      date = date + 180;
    } else if (user.subscriptionType === "Premium") {
      date = date + 365;
    }
    return date;
  };
  let returnDate = getDateInDays(user.returnDate);
  let currentDate = getDateInDays();
  let subscriptionDate = getDateInDays(user.subscriptionDate);
  let subscriptionExpiration = subscriptionType(subscriptionDate);

    const data = {
      ...user,
      isSubscriptionExpired: subscriptionExpiration < currentDate,
      daysLeftForExpiration:
        subscriptionExpiration <= currentDate
          ? 0
          : subscriptionExpiration - currentDate,
      fine:
        returnDate < currentDate && subscriptionExpiration <= currentDate ? 100
        :returnDate < currentDate && subscriptionExpiration >=currentDate ?50
        : 0,
    };
    return res.status(200).json({
      success: true,
      message: "Subscription detail for the user is: ",
      data,
    });
}