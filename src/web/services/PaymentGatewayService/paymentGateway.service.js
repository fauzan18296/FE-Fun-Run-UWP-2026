import axios from "axios"

export const transactionQris = async (bodyName, bodyEmail, bodyPhone, bodyCategory) => {
  const API_URL = import.meta.env.VITE_API_URL
  const api = await axios.post(`${API_URL}/api/v1/payment/create`, 
        {
          name: bodyName,
          email: bodyEmail,
          phone: bodyPhone,
          category: bodyCategory
        },
          {
          headers: {
              "Content-Type": "application/json"
          }
          }).catch(err => console.log(`Error: ${err.message}`))
  const response = api.data
  return response
  }