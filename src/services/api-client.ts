import axios from 'axios';


export default axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    api_key: 'e6267b995a78495fa289d2cf02aa58e1',
  },
});

// Created Free account on RAWG API and got the API key from the link below

// https://rawg.io/@sunildeepa/apikey
// sunildeepa
// Honnavara@11
// sunilkumarpv90@gmail.com
// Find the screenshot of the Account info and API key in desktop 
