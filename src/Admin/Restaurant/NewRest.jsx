import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import {db} from "../../Config/Config"
import { addDoc, collection } from 'firebase/firestore';

export default function NewDest() {

  const [restName, setRestName] = useState('');
  const [rating, setRating] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault();
    const ref=collection(db,"restaurants");
    try{
      await addDoc(ref,{
                name: restName,
                rating:rating,
                description: description,
                image: image||"",
                });
                alert("Data added successfuly");
                } catch(error){
                console.log(error)
                }
    
    // console.log('Restaurant Added:', { restName, rating, price, description, image });
   
    setRestName('');
    setRating('');
    setPrice('');
    setDescription('');
    setImage('');
  };
  return (
    <Container maxWidth="sm"> <br />
   <Box textAlign="center" mb={3}>
        <Typography variant="h4" gutterBottom>
          Add New Restaurant
        </Typography>
      </Box>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Restaurant Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={restName}
          onChange={(e) => setRestName(e.target.value)}
          required
        />
        <TextField
          label="Rating (1-5)"
          variant="outlined"
          fullWidth
          margin="normal"
          type="float"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          inputProps={{ min: 1, max: 10 }}
          required
        />
        <TextField
          label="Description"
          variant="outlined"
          fullWidth
          margin="normal"
          multiline
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <TextField
          label="Image URL"
          variant="outlined"
          fullWidth
          margin="normal"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
           <Button
          variant="contained"
          component="label">
          Upload File
          <input
            type="file"
            hidden
          />
        </Button>
        <Box textAlign="center" mt={2}>
          <Button type="submit" variant="contained" color="primary">
            Add Restaurant
          </Button>
        </Box>
      </form>
    </Container>
  )
}
