// API Communication Module
const API = {
  async getQuestions() {
    try {
      const response = await fetch('/config/questions.json');
      if (!response.ok) throw new Error('Failed to load questions');
      return response.json();
    } catch (error) {
      console.error('Error fetching questions:', error);
      throw error;
    }
  },

  async submitAnswers(answers) {
    try {
      const payload = {
        answers: answers,
        timestamp: new Date().toISOString()
      };

      const response = await fetch('/src/scoring.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error('Error submitting answers:', error);
      throw error;
    }
  },

  async generateLLMSynthesis(themeScores, topRisks, riskLevel) {
    try {
      const payload = {
        themeScores: themeScores,
        topRisks: topRisks,
        riskLevel: riskLevel
      };

      const response = await fetch('/src/llm.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error('Error generating synthesis:', error);
      return { synthesis: ' Impossible de générer la synthèse.' };
    }
  }
};
