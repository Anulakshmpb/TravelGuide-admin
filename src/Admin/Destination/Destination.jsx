import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import { useNavigate } from 'react-router-dom';
import "./Destination.css";
const ExpandMore = styled(IconButton)(({ theme, expand }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  transform: expand ? 'rotate(180deg)' : 'rotate(0deg)',
}));

const CardContainer = styled('div')({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '24px',
  padding: '16px',
  margin: '25px'
});
const StyledCard = styled(Card)({
  width: '280px',
  flex: '0 0 auto', 
});
const Rating = styled('div')({
  display: 'flex',
  alignItems: 'center',
  marginLeft: 'auto',
});
const Price = styled('div')({
  fontWeight: 'bold',
  margin: '5px 0',
});
const StyledButton = styled(Button)({
  position: 'absolute',
  top: '16px',
  right: '16px',
  zIndex: 1,
});

const cardData = [
  {
    title: "Edakkal Cave",
    image: ["https://imvoyager.com/wp-content/uploads/2018/02/Edakkal-Caves.jpg"],
    location: "Sulthan Bathery, Wayanad,Kerala",
    },
  {
    title: "Banasura Dam",
    image: "https://wayanadfort.com/images/wayanad-banasura-sagar-dam.jpg",
   location: "Sulthan Bathery, Wayanad,Kerala",
  },
  
  {
    title: "Karapuzha Dam",
    image: "https://img.traveltriangle.com/blog/wp-content/uploads/2024/10/utm-Copy-61.jpg",
    location: "Sulthan Bathery, Wayanad,Kerala",
  },
];

export default function RestaurantCards() {
  const [expandedStates, setExpandedStates] = React.useState(
    cardData.map(() => false)
  );
  const navigate = useNavigate();
  const handleExpandClick = (index) => {
    const newStates = [...expandedStates];
    newStates[index] = !newStates[index];
    setExpandedStates(newStates);
  };
  const handleAddDestClick = () => {
    navigate('/newdest'); 
  };
  return (
    
    <div style={{ position: 'relative' }}>
      <Button className='addbtn'
        variant="contained" 
        color="primary" 
        startIcon={<AddIcon />} 
        onClick={handleAddDestClick}
        style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 1 }}
      >
        Add
      </Button>
    
 <CardContainer>
  
      {cardData.map((card, index) => (
        <Card key={index} sx={{ 
          maxWidth: 345,
          minWidth: 300,
          flex: '1 0 auto',
          marginLeft:'20px'
        }}>
          <CardHeader
            title={card.title}>

          </CardHeader>
          <CardMedia
            component="img"
            height="194"
            image={card.image}
            alt={card.title}
          />
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              <Box display="flex" alignItems="center">
                       <LocationPinIcon />
                       <Typography variant="h6" component="div" sx={{ marginLeft: 1 }}>
                           {card.location}
                       </Typography>
                   </Box>
              
              {/* <span 
                style={{color: 'blue', cursor: 'pointer', marginLeft: '4px'}}
                onClick={() => handleExpandClick(index)}
              >Read more
              </span><br /> */}
              <br />
             <Button className='destbtn m-20'variant="contained" startIcon={<TipsAndUpdatesIcon />} style={{marginLeft:'20px'}}>
               Update
              </Button>
              <Button className='dlt' variant="contained" startIcon={<DeleteIcon />} style={{marginLeft:'20px'}}>
               Delete
              </Button>
              
            </Typography>
          </CardContent>
          {/* <CardActions disableSpacing>
          </CardActions> */}
          {/* <Collapse in={expandedStates[index]} timeout="auto" unmountOnExit>
            <CardContent>
              <Typography paragraph>
                {card.expandedContent}
              </Typography>
            </CardContent>
          </Collapse> */}
           
        </Card>
      ))}
    </CardContainer>
  </div>
  );
}
