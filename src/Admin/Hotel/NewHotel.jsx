import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import {db} from "../../Config/Config"
import { addDoc, collection } from 'firebase/firestore';

export default function NewHotel() {

  const [hotelName, setHotelName] = useState('');
  const [rating, setRating] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault();
    const ref = collection(db,"hotels"); 
        try {
        await addDoc(ref,{
          name: hotelName,
          rating:rating,
          price:price,
          description: description,
          image: image||"",
          });
          alert("Data added successfuly");
          } catch(error){
          console.log(error)
          }
    // console.log('Hotel Added:', { hotelName, rating, price, description, image });
  
    setHotelName('');
    setRating('');
    setPrice('');
    setDescription('');
    setImage('');
  };
  return (
    <Container maxWidth="sm"> <br />
   <Box textAlign="center" mb={3}>
        <Typography variant="h4" gutterBottom>
          Add New Hotel
        </Typography>
      </Box>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Hotel Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={hotelName}
          onChange={(e) => setHotelName(e.target.value)}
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
          inputProps={{ min: 1, max: 5 }}
          required
        />
        <TextField
          label="Price"
          variant="outlined"
          fullWidth
          margin="normal"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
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
            Add Hotel
          </Button>
        </Box>
      </form>
    </Container>
  )
}
