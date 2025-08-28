const {UserModel, BookModel } = require("../models/index");


exports.getAllBooks = async(req,res) => {
    const books = await BookModel.find();
    if(books.length ===0){
        return res.status(404).json({
            success:false,
            message:"no book found..."
        })
    }
    res.status(200).json({
        success:true,
        message:"books found",
        data:books,
    })
};

exports.getSingleBookById = async( req,res) => {
    const {id} = req.params;
    const book = await BookModel.findbyId(id);
    if(!book){
       return res.status(404).json({
        success: false,
        message : "book not found"
       })
    }
    return res.status(200).json({
        success:true,
        message:"book found",
        data:book,
    })

};

exports.getAllIssuedBooks = async(req,res) => {
    const users = await UserModel.find({
        issuedBook : {$exists : true}
    }).populate("issuedBook");


    // const issuedBook = users.map((each)=> new issuedBook(each));

    if(issuedBooks.length===0){
        return res.status(404).json({
            success:false,
            message:"no book have been issued yet..."
        });
    }
    return res.status(200).json({
            success:true,
            message : "users with the issued book...",
            data:issuedBooks,
        })
};

