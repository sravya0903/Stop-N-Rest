import React from 'react';

import OwnerFooter from './OwnerFooter';

import {

  Container,

  Grid,

  Card,

  CardContent,

  CardMedia,

  Typography,

  Button,

  Box,

  Slide,

} from '@mui/material';

import { useInView } from 'react-intersection-observer';

import OwnerAppBar from '../components/OwnerAppBar';
 
const cardData = [

  {

    title: 'Access a world of travellers',

    description:

      'From long-range planners to last-minute bookers, bring travelers to your door from around the world.',

    image:

      'https://hub.wtm.com/wp-content/uploads/2021/01/shutterstock_1156349101-1200x480.png',

  },

  {

    title: 'Attract your ideal guests',

    description:

      'Book your ideal guests—travelers who delight in what you provide and want to return again and again.',

    image:

      'https://img.freepik.com/free-photo/applicant-greeting-hr-manager-job-interview_74855-1098.jpg?w=740&t=st=1649241153~exp=1649241753~hmac=adfd256d67726cc8bc640baa00c3c7b5eb53331aa5ccfe7951d4395caa0a6703',

  },

  {

    title: 'Grow your business',

    description:

      'Make decisions based on real-time data, be more competitive and help increase visibility and bookings.',

    image:

      'https://www.moglix.com/blog/wp-content/uploads/2020/02/smartly-grow-your-business-blog-banner.jpg',

  },

];
 
const AnimatedCard = ({ card, index }) => {

  const { ref, inView } = useInView({

    threshold: 0.2,

    triggerOnce: true,

  });
 
  return (
<Grid item xs={12} ref={ref}>
<Slide

        direction={index % 2 === 0 ? 'right' : 'left'}

        in={inView}

        timeout={700}
>
<Card

          elevation={8}

          sx={{

            display: 'flex',

            flexDirection: { xs: 'column', md: 'row' },

            alignItems: 'center',

            borderRadius: 4,

            overflow: 'hidden',

            backgroundColor: '#fff',

            transform: 'translateY(0)',

            transition: 'transform 0.3s ease, box-shadow 0.3s ease',

            '&:hover': {

              transform: 'translateY(-10px)',

              boxShadow: 15,

            },

          }}
>
<CardMedia

            component="img"

            image={card.image}

            alt={card.title}

            sx={{

              width: { xs: '100%', md: 400 },

              height: { xs: 200, md: 250 },

              objectFit: 'cover',

            }}

          />
<CardContent sx={{ flex: 1, p: 3 }}>
<Typography

              variant="h5"

              fontWeight="bold"

              color="primary"

              gutterBottom
>

              {card.title}
</Typography>
<Typography color="text.primary" sx={{ fontSize: '1.1rem' }}>

              {card.description}
</Typography>
</CardContent>
</Card>
</Slide>
</Grid>

  );

};
 
const OwnerDashboard = () => {

  return (
<>
<OwnerAppBar />
<Box sx={{ py: 6, backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
<Container>
<Typography

            variant="h4"

            color="primary"

            align="center"

            fontWeight="bold"

            gutterBottom
>

            Bring the right guests within reach
</Typography>
<Typography

            align="center"

            color="text.secondary"

            sx={{ mb: 6, fontSize: '1.1rem' }}
>

            Connect with millions of people whose purpose, taste and budget make your property the perfect place to stay.
</Typography>
 
          <Grid container spacing={5}>

            {cardData.map((card, index) => (
<AnimatedCard key={index} card={card} index={index} />

            ))}
</Grid>
 
          <Box sx={{ mt: 7, display: 'flex', justifyContent: 'center' }}>


</Box>
</Container>
</Box>
<OwnerFooter/>
</>

  );

};
 
export default OwnerDashboard;

 