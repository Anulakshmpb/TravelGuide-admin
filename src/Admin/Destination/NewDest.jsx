import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { LoadScript, Autocomplete } from "@react-google-maps/api";
import {db} from "../../Config/Config"
import { addDoc, collection } from 'firebase/firestore';


export default function NewDest() {
  const [autocomplete,setAutocomplete] = useState(null);
  const MapApi = "AIzaSyCrEWeL6jlSoCIOngFUk8tmY46wuvQKdhM";
  const libraries = ["places"];
  const [placeDetails, setplaceDetails] = useState({
    lat: "",
    lng: ""
  });


  // ================ Handle change in locations ================ //
  const handlePlaceChanged = (e) => {
  const place = autocomplete.getPlace();
      if (place.geometry) {
         setplaceDetails({
         lat: place.geometry.location.lat(), lng: place.geometry.location.lng(),place: place.formatted_address
        });
      }
  };
  const [destName, setDestName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log('Destination Added:', { destName, description, image });
    const ref = collection(db,"destination"); //unique id auto created - collection
    try {
    await addDoc(ref,{
      name: destName,
      description: description,
      image: image||"",
      ...placeDetails
    });
    alert("Data added successfuly");
  } catch(error){
    console.log(error)
  }
    setDestName('');
    setDescription('');
    setImage('');
  };
  return (
    <Container maxWidth="sm"> <br />
   <Box textAlign="center" mb={3}>
        <Typography variant="h4" gutterBottom>
          Add New Destination
        </Typography>
      </Box>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Destination Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={destName}
          onChange={(e) => setDestName(e.target.value)}
          required
        />
         <LoadScript googleMapsApiKey={MapApi} libraries={libraries}>
      <Autocomplete
        onLoad={setAutocomplete}
        onPlaceChanged={(e)=>handlePlaceChanged(e)}
      >
        <input
          type="text"
          placeholder="Search places..."
          style={{
            width: "525px",
            height: "40px",
            padding: "0 12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
      </Autocomplete>
    </LoadScript>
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
            Add Destination
          </Button>
        </Box>
      </form>
    </Container>
  )
}
