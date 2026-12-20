const express = require("express");
const users = require("../data/users.json");
const books = require("../data/books.json");

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    });
});

router.get("/:id", (req, res) => {
    const book = books.find((each) => each.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found ${req.params.id}`
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

router.post("/", (req, res) => {
    const { id, title, author, year, genre, available = true } = req.body;
    const numericId = Number(id);

    if (
        !Number.isInteger(numericId) ||
        numericId < 1 ||
        !title ||
        !author ||
        !genre ||
        !Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        typeof available !== "boolean"
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid id, title, author, year, genre, and availability"
        });
    }

    if (books.some((each) => each.id === numericId)) {
        return res.status(409).json({
            success: false,
            message: `Book Already Exists with id: ${id}`
        });
    }

    const newBook = {
        id: numericId,
        title,
        author,
        year: Number(year),
        genre,
        available
    };
    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book Created Successfully",
        data: newBook
    });
});

router.put("/:id", (req, res) => {
    const bookIndex = books.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found ${req.params.id}`
        });
    }

    const { data } = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide data to update"
        });
    }

    books[bookIndex] = { ...books[bookIndex], ...data, id: books[bookIndex].id };

    res.status(200).json({
        success: true,
        data: books[bookIndex],
        message: "Book Updated Successfully"
    });
});

router.delete("/:id", (req, res) => {
    const bookIndex = books.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book Not Found for id: ${req.params.id}`
        });
    }

    books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: "Book Deleted Successfully",
        data: books
    });
});

/**
 * Router: /users/subsription-details/:id
 * Method: GET
 * Discription: Get all the issues books for a user by their ID
 * Access: Public
 * Parameters: ID
 */

router.get("/subscription-details/:id", (req, res) => {
    const { id } = req.params;

    const user = users.find((each) => each.id === Number(id));
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});

//     // Get the issued books for the user
// //     const issuedBooks = books.filter((book)=> book.issued === true && book.issuedTo === id);

// //     res.status(200).json({
// //         success: true,
// //         message: issuedBooks
// //     });
// // });

//     //Extract the subscription details
//     const getDateInDays = (data = '') =>{
//         let date;
//         if(data){
//             date = new Date(data);
//         }else{
//             date = new Date();
//         }
//         let days = Math.floor(data/ (1000 * 60 * 60 * 24));
//         return days;
//     }

//     const subscriptionType = (data) => {
//     if(user.subscriptionType ===  "Basic"){
//             date = date + 90
//         }else if(user.subscriptionType === "Standard"){
//             date = date + 180
//     }else if(user.subscriptionType === "Premium"){
//             daye = date + 365
//         }
//         return date;
//     }

//     // Subscription Exption Calculation
//     // January 1, 1970 UTC // millisecounds
//    let returnDate = getDateInDays(user.returnDate);
//     let currentDate = getDateInDays();
//     let subscriptionDate = getDateInDays(user.currentDate);
//     let subscriptionExpiration = subscriptionType(subscriptionExpiration);

//     const data = {
//         ...user,
//         subscriptionExpired: subscriptionExpiration < currentDate,
//         subscriptionDaysLeft: subscriptionExpiration - currentDate,
//         daysLeftForExpiration: returnDate - currentDate,
//         returnDate: returnDate < currentDate ? "Book is overdue" returnDate,
//         fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
//     }

//     res.status(200).json({
//         success: true,
//         data: data
//     })

router.get("/issued/for-users", (req, res) => {
    const issuedBooks = [];

    users.forEach((user) => {
        const userBookIds = Array.isArray(user.issuedBooks)
            ? user.issuedBooks
            : user.issuedBook === undefined
                ? []
                : [user.issuedBook];

        userBookIds.forEach((bookId) => {
            const book = books.find((each) => each.id === Number(bookId));
            if (book) {
                issuedBooks.push({
                    ...book,
                    issuedBy: user.name,
                    issuedDate: user.issuedDate,
                    returnDate: user.returnDate
                });
            }
        });
    });

    if (issuedBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No Books issued yet"
        });
    }

    res.status(200).json({
        success: true,
        data: issuedBooks
    });
});

module.exports = router;
