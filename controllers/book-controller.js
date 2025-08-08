const {UserModal, BookModal } = require("../modals/index");

// const issuedBook  = require("../dtos/book-dto");
const IssuedBook = require("../dtos/book-dto");


const getAllBooks = async(req,res) => {
    const books = await BookModal.find();
    if(books.length ===0){
        return res.status(404).json({
            success:false,
            message:"no book found..."
        })
    }
    return res.status(200).json({
        success:true,
        message:"books found",
        data:books,
    })
};

const getSingleBookById = async( req,res) => {
    const {id} = req.params;
    const book = await BookModal.findbyId(id);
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
    const users = await UserModal.find({
        issuedBook : {$exists : true}
    }).populate("issuedBook");

    //DATA TRANSFER OBJECT (DTO)
    const issuedBooks = users.map((each)=>new IssuedBook(each));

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

exports.addnewBook = async(req,res)=>{
    const { data } = req.body;

    if(!data){
    return res.status(404).json({
        success:false,
        message:"no data to add a book",
    });
    };

    await BookModal.create(data);
    const allBooks = await BookModal.find(); 

    return res.status(201).json({
        success:true,
        message:"added a book successfully,,,",
        data:allBooks
    })

};

exports.updateBookById = async (req,res)=>{
    
    const id = req.params.id;
    const data  = req.body.data;

    const updatedBook = await BookModal.findOneAndUpdate({
        _id:id,
    }, data, {
        new: true,
    });

    return res.status(200).json({
        success:true,
        message:"updated a book by its id",
        data:updatedBook,
    })
}; 

module.exports = {getAllBooks, getSingleBookById};