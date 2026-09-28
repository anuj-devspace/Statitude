import apiClient from '../api/client';
import { MOCK_TASKS } from '../data/mockTasks';

export const chatService = {
  async getChatStatus() {
    try {
      const response = await apiClient.get('/chat/status');
      return response.data;
    } catch {
      return {
        status: 'online',
        engine: 'Statitude CivicBot NLU Core (Ready for Live Backend)',
        supportedLanguages: ['en', 'hi', 'mr'],
        indexedMunicipalities: ['PMC', 'BMC', 'PCMC', 'STATEWIDE']
      };
    }
  },

  async sendMessage(message, language = 'en', municipality = 'PMC') {
    try {
      const response = await apiClient.post('/chat', {
        message,
        language,
        municipality
      });
      return response.data;
    } catch (err) {
      console.warn('Backend chat service offline, running client-side CivicBot NLU matcher.', err.message);
      
      const q = message.toLowerCase();
      
      // Match query to task
      let matchedTask = null;
      if (q.includes('birth') || q.includes('janam') || q.includes('जन्म') || q.includes('baal') || q.includes('baby')) {
        matchedTask = MOCK_TASKS.find((t) => t.title.toLowerCase().includes('birth') && (municipality ? t.municipality === municipality : true)) || MOCK_TASKS[1];
      } else if (q.includes('gumasta') || q.includes('shop') || q.includes('business') || q.includes('dukan') || q.includes('दुकान') || q.includes('व्यापार')) {
        matchedTask = MOCK_TASKS.find((t) => t.title.toLowerCase().includes('business') || t.title.toLowerCase().includes('gumasta')) || MOCK_TASKS[0];
      } else if (q.includes('passport') || q.includes('flight') || q.includes('abroad') || q.includes('पासपोर्ट')) {
        matchedTask = MOCK_TASKS.find((t) => t.title.toLowerCase().includes('passport')) || MOCK_TASKS[5];
      } else if (q.includes('trade') || q.includes('pcmc')) {
        matchedTask = MOCK_TASKS.find((t) => t.municipality === 'PCMC') || MOCK_TASKS[4];
      }

      // Generate localized response
      let replyText = '';
      if (language === 'mr') {
        if (matchedTask) {
          replyText = `मी आपल्या विनंतीनुसार **${matchedTask.title}** ची अधिकृत माहिती शोधली आहे. या प्रक्रियेत **${matchedTask.steps.length} टप्पे** आहेत. अंदाजे वेळ: **${matchedTask.totalDurationMins} मिनिटे** आणि शुल्क: **₹${matchedTask.totalCost}**. खालील रोख मार्गदर्शक पहा.`;
        } else {
          replyText = `नमस्कार! मी **Statitude CivicBot** आहे. मी आपल्याला महाराष्ट्र महानगरपालिका (पुणे PMC, मुंबई BMC, PCMC) मधील अधिकृत सरकारी प्रक्रिया, कागदपत्रे आणि कार्यालयांचे नकाशे शोधण्यात मदत करू शकतो. आपल्याला कोणत्या सेवेची माहिती हवी आहे?`;
        }
      } else if (language === 'hi') {
        if (matchedTask) {
          replyText = `मैंने आपके अनुरोध के अनुसार **${matchedTask.title}** का आधिकारिक रोडमैप खोज लिया है। इस प्रक्रिया में कुल **${matchedTask.steps.length} चरण** हैं। अनुमानित समय: **${matchedTask.totalDurationMins} मिनट** और सरकारी शुल्क: **₹${matchedTask.totalCost}**।`;
        } else {
          replyText = `नमस्ते! मैं **Statitude CivicBot** हूँ। मैं आपको महाराष्ट्र नगर निगमों (PMC, BMC, PCMC) के जन्म प्रमाण पत्र, गुमास्ता लाइसेंस, पासपोर्ट और ट्रेड लाइसेंस की चरणबद्ध प्रक्रिया में सहायता कर सकता हूँ।`;
        }
      } else {
        if (matchedTask) {
          replyText = `I found the official statutory roadmap for **${matchedTask.title}** (${matchedTask.municipality} — ${matchedTask.city}). It consists of **${matchedTask.steps.length} sequential steps**, estimated total duration of **${matchedTask.totalDurationMins} mins**, and estimated official cost of **₹${matchedTask.totalCost}**.`;
        } else {
          replyText = `Hello! I am **Statitude CivicBot**, your Maharashtra civic bureaucracy assistant. You can ask me about **Birth Certificates**, **Shop Act / Gumasta**, **Trade Licenses**, **Passports**, required documents, or office timings in Pune (PMC), Mumbai (BMC), or PCMC.`;
        }
      }

      return {
        reply: replyText,
        matchedTask: matchedTask || null,
        suggestions: [
          "How to get a Birth Certificate in Pune?",
          "Gumasta license documents in Mumbai",
          "PCMC Trade License fees and timings",
          "Fresh Passport application procedure"
        ],
        timestamp: new Date().toISOString()
      };
    }
  }
};

export default chatService;
