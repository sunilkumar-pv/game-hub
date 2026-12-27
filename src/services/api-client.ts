import axios from 'axios';


export default axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: 'e6267b995a78495fa289d2cf02aa58e1',
  },
});

