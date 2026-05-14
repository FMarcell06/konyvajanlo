import axios from "axios";

const baseUrl = "http://localhost:8000"

export const getCategories = async (setCategories) => {
    const resp = await axios.get(baseUrl+"/api/categories")
    setCategories(resp.data)
}

export const getBooksByCateg = async (setBooks,categId) => {
    const resp = await axios.get(baseUrl+"/api/books/"+categId)
    setBooks(resp.data)
}

export const getBooksBySearch = async (setBooks,searchedWord) => {
    const resp = await axios.get(baseUrl+"/api/book/"+searchedWord)
    setBooks(resp.data)
}