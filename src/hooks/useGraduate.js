import axios from 'axios';
import { useState } from 'react';

const BASE_URL = 'http://localhost:3000'; 

export function useGraduate() {
  const [graduates, setGraduates] = useState([]);

  async function getAllGraduates() {
    try {
      const { data } = await axios.get(`${BASE_URL}/graduates/`);
      setGraduates(data);
    } catch (error) {
      console.error("Error fetching graduates:", error);
    }
  }

  async function getGraduatesWithStudentInfo() {
    try {
      const { data } = await axios.get(`${BASE_URL}/graduates/v2/`);
      setGraduates(data);
    } catch (error) {
      console.error("Error fetching graduates with student info:", error);
    }
  }

  return {
    graduates,
    getAllGraduates,
    getGraduatesWithStudentInfo,
  };
}
