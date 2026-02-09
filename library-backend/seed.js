const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book'); // Sigurohu që path-i është i saktë

dotenv.config();

const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "9780743273565", category: "Classic", imageUrl: "https://m.media-amazon.com/images/I/81af+MC73RL.jpg", publishedYear: 1925 },
    { title: "1984", author: "George Orwell", isbn: "9780451524935", category: "Dystopian", imageUrl: "https://m.media-amazon.com/images/I/71kxa1-qZBL.jpg", publishedYear: 1949 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", isbn: "9780547928227", category: "Fantasy", imageUrl: "https://m.media-amazon.com/images/I/710+HcoP38L.jpg", publishedYear: 1937 },
    { title: "Atomic Habits", author: "James Clear", isbn: "9780735211292", category: "Self-Help", imageUrl: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg", publishedYear: 2018 },
    { title: "Deep Work", author: "Cal Newport", isbn: "9781455586691", category: "Productivity", imageUrl: "https://m.media-amazon.com/images/I/417Pba0x9GL._SX327_BO1,204,203,200_.jpg", publishedYear: 2016 },
    { title: "The Alchemist", author: "Paulo Coelho", isbn: "9780062315007", category: "Fiction", imageUrl: "https://m.media-amazon.com/images/I/51Z0nLAfLmL.jpg", publishedYear: 1988 },
    { title: "Clean Code", author: "Robert C. Martin", isbn: "9780132350884", category: "Programming", imageUrl: "https://m.media-amazon.com/images/I/41xShbXh6dL._SX379_BO1,204,203,200_.jpg", publishedYear: 2008 },
    { title: "Sapiens", author: "Yuval Noah Harari", isbn: "9780062316097", category: "History", imageUrl: "https://m.media-amazon.com/images/I/713jIoMO3UL.jpg", publishedYear: 2011 },
    { title: "The Silent Patient", author: "Alex Michaelides", isbn: "9781250301697", category: "Thriller", imageUrl: "https://m.media-amazon.com/images/I/81LFApPcnWL.jpg", publishedYear: 2019 },
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", isbn: "9780374275631", category: "Psychology", imageUrl: "https://m.media-amazon.com/images/I/41shS8m9SjL._SX332_BO1,204,203,200_.jpg", publishedYear: 2011 },
    { title: "The 5 AM Club", author: "Robin Sharma", isbn: "9781443456623", category: "Motivation", imageUrl: "https://m.media-amazon.com/images/I/41S7S-8pSBL._SX330_BO1,204,203,200_.jpg", publishedYear: 2018 },
    { title: "Zero to One", author: "Peter Thiel", isbn: "9780804139298", category: "Business", imageUrl: "https://m.media-amazon.com/images/I/71uAI28kJuL.jpg", publishedYear: 2014 },
    { title: "The Psych. of Money", author: "Morgan Housel", isbn: "9780857197689", category: "Finance", imageUrl: "https://m.media-amazon.com/images/I/81Dky+tD+pL.jpg", publishedYear: 2020 },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", isbn: "9781612680194", category: "Finance", imageUrl: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg", publishedYear: 1997 },
    { title: "Dune", author: "Frank Herbert", isbn: "9780441172719", category: "Sci-Fi", imageUrl: "https://m.media-amazon.com/images/I/4196pS6jD9L._SY346_.jpg", publishedYear: 1965 },
    { title: "The Power of Now", author: "Eckhart Tolle", isbn: "9781577314806", category: "Spirituality", imageUrl: "https://m.media-amazon.com/images/I/41fS2S-xX6L._SX330_BO1,204,203,200_.jpg", publishedYear: 1997 },
    { title: "Educated", author: "Tara Westover", isbn: "9780399588815", category: "Biography", imageUrl: "https://m.media-amazon.com/images/I/81WojUxbbFL.jpg", publishedYear: 2018 },
    { title: "The Da Vinci Code", author: "Dan Brown", isbn: "9780307474278", category: "Mystery", imageUrl: "https://m.media-amazon.com/images/I/815W66PruLL.jpg", publishedYear: 2003 },
    { title: "Start with Why", author: "Simon Sinek", isbn: "9781591846444", category: "Leadership", imageUrl: "https://m.media-amazon.com/images/I/71uK87pYpRL.jpg", publishedYear: 2009 },
    { title: "Meditiations", author: "Marcus Aurelius", isbn: "9780812968255", category: "Philosophy", imageUrl: "https://m.media-amazon.com/images/I/816f1q+0nFL.jpg", publishedYear: 180 }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB...");
        
        await Book.deleteMany({}); // Fshin librat e vjetër që të mos kemi gabime me ISBN
        console.log("Old books removed.");

        await Book.insertMany(books);
        console.log("20 professional books added successfully!");

        mongoose.connection.close();
    } catch (err) {
        console.error(err);
    }
};

seedDB();