
import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

//handle delteion

const DeleteBook = () => {
    const navigate = useNavigate()//change routes
    const {id} = useParams() //get id from route to identify which to delte


    useEffect(() => { //run when compoenent loads

        //http request to delte remove book id
      axios.delete('http://localhost:3001/book/book/'+id)
      .then(res => {
          if(res.data.deleted) {//checks if the server delted succefully
              navigate('/books')
          }
      }).catch(err => console.log(err))
    }, [])
}

export default DeleteBook
