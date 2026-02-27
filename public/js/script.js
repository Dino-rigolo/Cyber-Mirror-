// Cyber Mirror - Main Application Logic

let currentQuestionIndex = 0;
let questions = [];
let answers = {};
let characterAnimator = null;
let themes = {};
let pendingValidateCallback = null;

// Initialize the application
async function initializeApp() {
  try {
    const response = await fetch('/api.php');
    const config = await response.json();
    questions = config.questions;
    themes = config.themes || {};
    
    // Initialize character animator
    characterAnimator = new CharacterAnimator();
    
    // Setup validate button once
    setupValidateButton();
    
    // Start with first question
    displayQuestion(0);
  } catch (error) {
    console.error('Error initializing app:', error);
  }
}

// Setup validate button with single event listener
function setupValidateButton() {
  const validateBtn = document.getElementById('validate-btn');
  if (validateBtn) {
    validateBtn.addEventListener('click', () => {
      if (pendingValidateCallback) {
        pendingValidateCallback();
      }
    });
  }
}

// Get theme name
function getThemeName(themeId) {
  return themes[themeId]?.name || themeId;
}

// Display a specific question
function displayQuestion(index) {
  if (index < 0 || index >= questions.length) return;
  
  currentQuestionIndex = index;
  const question = questions[index];
  
  // Clean up Q9 phone element if leaving Q9
  const existingPhone = document.getElementById('q9-phone-element');
  if (existingPhone && question.id !== 9) {
    existingPhone.remove();
  }
  
  updateProgressBar(index);
  const container = document.getElementById('question-container');
  container.innerHTML = '';
  
  // Reset validate button state - always visible but disabled
  const validateBtn = document.getElementById('validate-btn');
  if (validateBtn) {
    validateBtn.disabled = true;
  }
  
  // Update header title with theme name
  const themeName = getThemeName(question.theme);
  const headerTitle = document.querySelector('.q-header h1');
  if (headerTitle) {
    headerTitle.textContent = `Cyber Mirror - ${themeName}`;
  }
  
  const questionHeader = document.createElement('div');
  questionHeader.className = 'question-header';
  questionHeader.innerHTML = `<h2><span class="question-text">${question.description}</span></h2>`;
  
  // Don't show description for scenario questions (they have it in the email)
  if (question.format !== 'scenario') {
    container.appendChild(questionHeader);
  }
  
  const answersContainer = document.createElement('div');
  answersContainer.className = 'answers-container';
  
  // For Q8 and Q9, add horizontal layout class
  if (question.id === 8 || question.id === 9) {
    answersContainer.classList.add('scenario-horizontal');
  }
  
  // Update layout based on question format
  const qMain = document.querySelector('.q-main');
  if (question.format === 'profile') {
    qMain.classList.add('profile-layout');
    // Hide character for Q10 and Q11 until selection is made
    if ((question.id === 10 || question.id === 11) && characterAnimator) {
      characterAnimator.hideCharacter();
    }
  } else {
    qMain.classList.remove('profile-layout');
  }
  
  switch (question.format) {
    case 'profile':
      displayProfileAnswers(question, answersContainer);
      break;
    case 'slider':
      displaySliderAnswers(question, answersContainer);
      break;
    case 'scenario':
      displayScenarioAnswers(question, answersContainer);
      break;
  }
  
  container.appendChild(answersContainer);
  updateNavigationButtons(index);
  
  // Show character only for profile questions when a selection is made
  // Do nothing by default - character appears only on selection
}

// Display profile-based answers
function displayProfileAnswers(question, container) {
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.className = 'ribbon';
    button.type = 'button';
    button.innerHTML = `<strong>${answer.label}</strong><span class="ribbon-desc">${answer.description}</span>`;
    
    // Test hover detection
    button.addEventListener('mouseenter', () => {
      console.log('🖱️ Hover sur:', answer.label);
    });
    
    button.addEventListener('mouseleave', () => {
      console.log('👋 Sorti du hover:', answer.label);
    });
    
    button.addEventListener('click', () => {
      // Extract character name
      const characterName = answer.profile || extractCharacterName(answer.label);
      
      // Remove previous selection
      document.querySelectorAll('.ribbon').forEach(b => b.classList.remove('selected'));
      button.classList.add('selected');
      
      // Update character display (no animation yet)
      if (characterAnimator) {
        characterAnimator.showCharacter(characterName);
      }
      
      // Store selected answer and character
      answers[question.id] = {
        answerLabel: answer.label,
        points: answer.points,
        characterName: characterName
      };
      
      // Show validate button
      showValidateButton(question.id, characterName);
    });
    container.appendChild(button);
  });
}

// Helper to extract character name from label
function extractCharacterName(label) {
  const match = label.match(/SIMONE|BOB|LISE|LÉLIO/i);
  return match ? match[0].toLowerCase() : 'lelio';
}

// Display slider-based answers
function displaySliderAnswers(question, container) {
  const sliderContainer = document.createElement('div');
  sliderContainer.className = 'slider-container';
  
  const valueDisplay = document.createElement('div');
  valueDisplay.className = 'slider-value';
  valueDisplay.textContent = question.answers[0].label;
  valueDisplay.id = `slider-value-q${question.id}`;
  
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.className = 'slider';
  slider.min = '0';
  slider.max = String(question.answers.length - 1);
  slider.value = '0';
  slider.id = `slider-q${question.id}`;
  
  const labelsContainer = document.createElement('div');
  labelsContainer.className = 'slider-labels';
  
  const numAnswers = question.answers.length;
  question.answers.forEach((answer, index) => {
    const label = document.createElement('div');
    label.className = 'slider-label';
    // Calculer la position en pourcentage pour aligner avec les positions du slider
    const positionPercent = numAnswers > 1 ? (index / (numAnswers - 1)) * 100 : 0;
    label.style.setProperty('--label-position', positionPercent + '%');
    label.innerHTML = `<span class="slider-label-text">${answer.label}</span>`;
    labelsContainer.appendChild(label);
  });
  
  slider.addEventListener('change', (e) => {
    const selectedIndex = parseInt(e.target.value);
    const selectedAnswer = question.answers[selectedIndex];
    valueDisplay.textContent = selectedAnswer.label;
    selectAnswer(question.id, selectedAnswer);
  });
  
  slider.addEventListener('input', (e) => {
    const selectedIndex = parseInt(e.target.value);
    const selectedAnswer = question.answers[selectedIndex];
    valueDisplay.textContent = selectedAnswer.label;
  });
  
  sliderContainer.appendChild(valueDisplay);
  sliderContainer.appendChild(slider);
  sliderContainer.appendChild(labelsContainer);
  container.appendChild(sliderContainer);
  
  // Initialize with default value (first answer)
  const defaultAnswer = question.answers[0];
  selectAnswer(question.id, defaultAnswer);
}

// Display scenario-based answers (Email interface)
function displayScenarioAnswers(question, container) {
  // Create main wrapper for browser simulation
  const browserWrapper = document.createElement('div');
  browserWrapper.className = 'browser-simulator';
  
  // For Q8 and Q9, add class to hide tabs
  if (question.id === 8 || question.id === 9) {
    browserWrapper.classList.add('no-tabs');
  }
  
  // Create browser tabs bar
  const tabsBar = document.createElement('div');
  tabsBar.className = 'browser-tabs';
  
  // Tab 1: Email tab (active)
  const emailTab = document.createElement('div');
  emailTab.className = 'browser-tab active';
  emailTab.innerHTML = `<span>✉️ Inbox</span>`;
  tabsBar.appendChild(emailTab);
  
  // Tab 2: Amazon tab (only for Q7)
  if (question.id === 7) {
    const amazonTab = document.createElement('div');
    amazonTab.className = 'browser-tab amazon-tab';
    amazonTab.id = 'amazon-tab';
    amazonTab.innerHTML = `<img style="border-radius: 4px;"src="https://thumbs.dreamstime.com/b/%C3%A9ditorial-du-logo-de-l-amazonie-d-illustration-sur-le-fond-blanc-la-banni%C3%A8re-blanche-ai-jpeg-vecteur-t%C3%A9l%C3%A9chargement-eps-208329107.jpg" alt="Amazon" class="amazon-logo"> amazon.fr`;
    amazonTab.style.cursor = 'pointer';
    amazonTab.addEventListener('click', () => {
      // Deselect all other actions
      document.querySelectorAll('.email-action.selected').forEach(btn => btn.classList.remove('selected'));
      // Add active class to amazon tab
      amazonTab.classList.add('active');
      selectAnswer(question.id, question.answers[1]); // Answer B: Go to amazon.fr directly
    });
    tabsBar.appendChild(amazonTab);
  }
  
  browserWrapper.appendChild(tabsBar);
  
  // Create email interface container
  const emailContainer = document.createElement('div');
  emailContainer.className = 'email-scenario-container';
  
  // Get current date formatted
  const now = new Date();
  const dateStr = now.toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  // Extract email from question
  const senderEmail = question.senderEmail || 'Expéditeur';
  
  // Extract subject from scenarioMessage (only for Q7) or use subject field (Q8) or description (Q9)
  let emailSubject;
  if (question.id === 7) {
    const subjectMatch = question.scenarioMessage?.match(/'([^']+)'/);
    emailSubject = subjectMatch ? subjectMatch[1] : question.description;
  } else if (question.id === 8 && question.subject) {
    // For Q8, use the subject field if available
    emailSubject = question.subject;
  } else {
    // For Q9 and fallback, use description
    emailSubject = question.description;
  }
  
  // Email header
  const emailHeader = document.createElement('div');
  emailHeader.className = 'email-header';
  
  // Special layout for question 7 with buttons next to "À:"
  if (question.id === 7) {
    emailHeader.innerHTML = `
      <div class="email-subject">Sujet: ${emailSubject}</div>
      <div class="email-from"><strong>${senderEmail}</strong></div>
      <div style="font-size: 12px; color: #999; margin-top: 8px;">${dateStr}</div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
        <div class="email-to">À: testeur@cybermirror.fr</div>
        <div style="display: flex; gap: 10px;">
          <button id="email-ignore-btn" class="email-action">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M20.53 4.53a.75.75 0 0 0-1.06-1.06l-16 16a.75.75 0 1 0 1.06 1.06l2.847-2.847c1.367.644 2.94 1.067 4.623 1.067c2.684 0 5.09-1.077 6.82-2.405c.867-.665 1.583-1.407 2.089-2.136c.492-.709.841-1.486.841-2.209s-.35-1.5-.841-2.209c-.506-.729-1.222-1.47-2.088-2.136q-.394-.303-.832-.583zM16.9 8.161l-1.771 1.771a3.75 3.75 0 0 1-5.197 5.197l-1.417 1.416A9.3 9.3 0 0 0 12 17.25c2.287 0 4.38-.923 5.907-2.095c.762-.585 1.364-1.218 1.77-1.801c.419-.604.573-1.077.573-1.354s-.154-.75-.573-1.354c-.406-.583-1.008-1.216-1.77-1.801q-.47-.361-1.008-.684m-5.87 5.87a2.25 2.25 0 0 0 3-3z" clip-rule="evenodd"/><path fill="currentColor" d="M12 5.25c1.032 0 2.024.16 2.951.431a.243.243 0 0 1 .1.407l-.824.825a.25.25 0 0 1-.237.067A9 9 0 0 0 12 6.75c-2.287 0-4.38.923-5.907 2.095c-.762.585-1.364 1.218-1.77 1.801c-.419.604-.573 1.077-.573 1.354s.154.75.573 1.354c.354.51.858 1.057 1.488 1.577c.116.095.127.27.02.377l-.708.709a.246.246 0 0 1-.333.016a9.5 9.5 0 0 1-1.699-1.824C2.6 13.5 2.25 12.723 2.25 12s.35-1.5.841-2.209c.506-.729 1.222-1.47 2.088-2.136C6.91 6.327 9.316 5.25 12 5.25"/><path fill="currentColor" d="M12 8.25q.178 0 .351.016c.197.019.268.254.129.394l-1.213 1.212a2.26 2.26 0 0 0-1.395 1.395L8.66 12.48c-.14.14-.375.068-.394-.129A3.75 3.75 0 0 1 12 8.25"/></svg>
            Ignorer
          </button>
          <button id="email-reply-btn" class="email-action">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M10 9V7.41c0-.89-1.08-1.34-1.71-.71L3.7 11.29a.996.996 0 0 0 0 1.41l4.59 4.59c.63.63 1.71.19 1.71-.7V14.9c5 0 8.5 1.6 11 5.1c-1-5-4-10-11-11"/></svg>
            Répondre
          </button>
        </div>
      </div>
    `;
  } else if (question.id === 9) {
    // Special layout for question 9 with buttons next to "À:" for C) and D)
    emailHeader.innerHTML = `
      <div class="email-subject">Sujet: ${emailSubject}</div>
      <div class="email-from"><strong>${senderEmail}</strong></div>
      <div style="font-size: 12px; color: #999; margin-top: 8px;">${dateStr}</div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
        <div class="email-to">À: testeur@cybermirror.fr</div>
        <div style="display: flex; gap: 10px;">
          <button id="email-ignore-btn-q9" class="email-action">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M20.53 4.53a.75.75 0 0 0-1.06-1.06l-16 16a.75.75 0 1 0 1.06 1.06l2.847-2.847c1.367.644 2.94 1.067 4.623 1.067c2.684 0 5.09-1.077 6.82-2.405c.867-.665 1.583-1.407 2.089-2.136c.492-.709.841-1.486.841-2.209s-.35-1.5-.841-2.209c-.506-.729-1.222-1.47-2.088-2.136q-.394-.303-.832-.583zM16.9 8.161l-1.771 1.771a3.75 3.75 0 0 1-5.197 5.197l-1.417 1.416A9.3 9.3 0 0 0 12 17.25c2.287 0 4.38-.923 5.907-2.095c.762-.585 1.364-1.218 1.77-1.801c.419-.604.573-1.077.573-1.354s-.154-.75-.573-1.354c-.406-.583-1.008-1.216-1.77-1.801q-.47-.361-1.008-.684m-5.87 5.87a2.25 2.25 0 0 0 3-3z" clip-rule="evenodd"/><path fill="currentColor" d="M12 5.25c1.032 0 2.024.16 2.951.431a.243.243 0 0 1 .1.407l-.824.825a.25.25 0 0 1-.237.067A9 9 0 0 0 12 6.75c-2.287 0-4.38-.923-5.907 2.095c-.762.585-1.364 1.218-1.77 1.801c-.419.604-.573 1.077-.573 1.354s.154.75.573 1.354c.354.51.858 1.057 1.488 1.577c.116.095.127.27.02.377l-.708.709a.246.246 0 0 1-.333.016a9.5 9.5 0 0 1-1.699-1.824C2.6 13.5 2.25 12.723 2.25 12s.35-1.5.841-2.209c.506-.729 1.222-1.47 2.088-2.136C6.91 6.327 9.316 5.25 12 5.25"/><path fill="currentColor" d="M12 8.25q.178 0 .351.016c.197.019.268.254.129.394l-1.213 1.212a2.26 2.26 0 0 0-1.395 1.395L8.66 12.48c-.14.14-.375.068-.394-.129A3.75 3.75 0 0 1 12 8.25"/></svg>
            Ignorer
          </button>
          <button id="email-delete-btn-q9" class="email-action">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
	<path fill="currentColor" d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z" />
</svg>
            Supprimer
          </button>
        </div>
      </div>
    `;
  } else {
    emailHeader.innerHTML = `
      <div class="email-subject">Sujet: ${emailSubject}</div>
      <div class="email-from"><strong>${senderEmail}</strong></div>
      <div style="font-size: 12px; color: #999; margin-top: 8px;">${dateStr}</div>
      <div class="email-to">À: testeur@cybermirror.fr</div>
    `;
  }
  
  // Email body with clickable zones
  const emailBody = document.createElement('div');
  emailBody.className = 'email-body';
  
  // Email content (main message)
  const emailContent = document.createElement('div');
  emailContent.className = 'email-content';
  
  const message = question.scenarioMessage || question.description;
  
  // For Q7, make URLs clickable
  if (question.id === 7) {
    // Regex to detect URLs
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = message.split(urlRegex);
    
    parts.forEach(part => {
      if (part && part.match(/^https?:\/\//)) {
        // It's a URL - create a clickable link
        const linkBtn = document.createElement('button');
        linkBtn.className = 'email-clickable-zone';
        linkBtn.style.color = '#0066cc';
        linkBtn.style.textDecoration = 'underline';
        linkBtn.style.background = 'none';
        linkBtn.style.border = 'none';
        linkBtn.style.cursor = 'pointer';
        linkBtn.style.padding = '0';
        linkBtn.textContent = part;
        linkBtn.addEventListener('click', () => {
          // Clear selected from all zones
          emailContent.querySelectorAll('.email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
          emailContainer.querySelectorAll('.email-action.selected').forEach(el => el.classList.remove('selected'));
          document.querySelectorAll('.amazon-tab.active').forEach(tab => tab.classList.remove('active'));
          // Add selected to this element
          linkBtn.classList.add('selected');
          selectAnswer(question.id, question.answers[0]); // A) Click link
        });
        emailContent.appendChild(linkBtn);
      } else if (part) {
        // Regular text
        const textNode = document.createTextNode(part);
        emailContent.appendChild(textNode);
      }
    });
  } else if (question.id === 9 && question.hasForm) {
    // For Q9: Parse message and create form inline (replacing the form text)
    // Split message into parts: before form, form section, and after
    const formStartRegex = /Merci de compléter le formulaire ci-dessous :/i;
    const formEndRegex = /\[ CONFIRMER ET SÉCURISER MON COMPTE \]/i;
    
    const beforeForm = message.split(formStartRegex)[0].trim();
    const afterForm = message.split(formEndRegex)[1] || '';
    
    // Add text before form
    if (beforeForm) {
      emailContent.appendChild(document.createTextNode(beforeForm));
      const br = document.createElement('br');
      emailContent.appendChild(br);
      emailContent.appendChild(document.createElement('br'));
    }
    
    // Create form container
    const formContainer = document.createElement('div');
    formContainer.style.marginTop = '20px';
    formContainer.style.padding = '15px';
    formContainer.style.backgroundColor = '#f9f9f9';
    formContainer.style.border = '1px solid #ddd';
    formContainer.style.borderRadius = '4px';
    
    // Form fields
    const fields = [
      { label: 'Identifiant client :', value: 'user.example@banque.fr' },
      { label: 'Mot de passe :', value: '••••••••••••••••' },
      { label: 'Numéro de carte bancaire :', value: '4532 •••• •••• 3456' }
    ];
    
    fields.forEach(field => {
      const fieldContainer = document.createElement('div');
      fieldContainer.style.marginBottom = '12px';
      
      const label = document.createElement('label');
      label.textContent = field.label;
      label.style.display = 'block';
      label.style.fontSize = '14px';
      label.style.marginBottom = '4px';
      label.style.fontWeight = '500';
      
      const input = document.createElement('input');
      input.type = 'text';
      input.value = field.value;
      input.readOnly = true;
      input.style.width = '100%';
      input.style.padding = '8px';
      input.style.border = '1px solid #ccc';
      input.style.borderRadius = '3px';
      input.style.boxSizing = 'border-box';
      input.style.fontSize = '13px';
      input.style.backgroundColor = '#f0f0f0';
      input.style.cursor = 'not-allowed';
      
      fieldContainer.appendChild(label);
      fieldContainer.appendChild(input);
      formContainer.appendChild(fieldContainer);
    });
    
    // Submit button
    const submitBtn = document.createElement('button');
    submitBtn.textContent = '[ CONFIRMER ET SÉCURISER MON COMPTE ]';
    submitBtn.className = 'q9-form-submit';
    submitBtn.style.width = '100%';
    submitBtn.style.padding = '10px';
    submitBtn.style.backgroundColor = '#d32f2f';
    submitBtn.style.color = 'white';
    submitBtn.style.border = 'none';
    submitBtn.style.borderRadius = '3px';
    submitBtn.style.cursor = 'pointer';
    submitBtn.style.fontWeight = 'bold';
    submitBtn.style.marginTop = '10px';
    submitBtn.style.transition = 'all 0.3s ease';
    submitBtn.addEventListener('click', () => {
      // Remove selected from other buttons
      emailContainer.querySelectorAll('.email-action.selected, .email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
      // Add selected to this button
      submitBtn.classList.add('selected');
      
      // Reset phone image if it exists
      const phoneImage = document.querySelector('.q9-phone-image');
      if (phoneImage) {
        phoneImage.dataset.locked = 'false';
        phoneImage.style.transition = 'transform 0.4s ease-in-out';
        phoneImage.style.transform = 'translateY(500px)';
        phoneImage.style.filter = 'drop-shadow(none)';
      }
      selectAnswer(question.id, question.answers[0]); // A) Submit form
    });
    
    formContainer.appendChild(submitBtn);
    emailContent.appendChild(formContainer);
    
    // Add text after form
    if (afterForm.trim()) {
      emailContent.appendChild(document.createElement('br'));
      emailContent.appendChild(document.createTextNode(afterForm.trim()));
    }
  } else {
    emailContent.textContent = message;
  }
  
  emailBody.appendChild(emailContent);
  
  // Add phone image for Q9 Answer B (Call bank directly)
  if (question.id === 9) {
    const phoneImageContainer = document.createElement('div');
    phoneImageContainer.className = 'q9-phone-container';
    phoneImageContainer.style.position = 'fixed';
    phoneImageContainer.style.left = '10%';
    phoneImageContainer.style.transform = 'translateX(-25%)';
    phoneImageContainer.style.bottom = '125px';
    phoneImageContainer.style.width = '200px';
    
    const phoneImage = document.createElement('img');
    phoneImage.src = '/img/tel.png';
    phoneImage.className = 'q9-phone-image';
    phoneImage.alt = 'Appeler votre banque';
    phoneImage.dataset.locked = 'false';
    phoneImage.style.width = '100%';
    phoneImage.style.height = '100%';
    phoneImage.style.cursor = 'pointer';
    phoneImage.style.objectFit = 'contain';
    phoneImage.style.transition = 'none'; // Disable initial transition
    phoneImage.style.transform = 'translateY(500px)'; // Start off-screen to the bottom
    
    let hoverTimeout = null; // Track hover timeout for reset
    
    // Mouse enter: slide image up
    phoneImageContainer.addEventListener('mouseenter', () => {
      phoneImage.style.transition = 'transform 0.4s ease-in-out';
      phoneImage.style.transform = 'translateY(0)'; // Visible position
      clearTimeout(hoverTimeout);
    });
    
    // Mouse leave: slide back down UNLESS clicked
    phoneImageContainer.addEventListener('mouseleave', () => {
      if (phoneImage.dataset.locked !== 'true') {
        hoverTimeout = setTimeout(() => {
          phoneImage.style.transition = 'transform 0.4s ease-in-out';
          phoneImage.style.transform = 'translateY(500px)';
        }, 200); // Small delay for smooth transition
      }
    });
    
    // Click: lock image in place and select Answer B
    phoneImage.addEventListener('click', (e) => {
      e.stopPropagation();
      phoneImage.dataset.locked = 'true';
      phoneImage.style.transition = 'none';
      phoneImage.style.transform = 'translateY(0)'; // Keep visible
      
      // Deselect all other Q9 answers
      document.querySelectorAll('#email-ignore-btn-q9, #email-delete-btn-q9').forEach(btn => {
        btn.classList.remove('selected');
      });
      // Remove selected from form submit button
      const formSubmitBtn = document.querySelector('.q9-form-submit');
      if (formSubmitBtn) formSubmitBtn.classList.remove('selected');
      
      document.querySelectorAll('.email-form input').forEach(input => {
        input.style.backgroundColor = '#fff';
      });
      
      // Add visual indicator that phone is selected
      phoneImage.style.opacity = '1';
      phoneImage.style.filter = 'drop-shadow(0 0 8px rgba(141, 26, 26, 0.21))';
      
      // Register Answer B selection
      selectAnswer(question.id, question.answers[1]); // B) Call bank directly (correct answer)
    });
    
    phoneImageContainer.appendChild(phoneImage);
    // Add phone to document body so it's positioned relative to viewport
    phoneImageContainer.style.display = 'block';
    phoneImageContainer.id = 'q9-phone-element';
    document.body.appendChild(phoneImageContainer);
  } else {
    // Hide phone when not on Q9
    const existingPhone = document.getElementById('q9-phone-element');
    if (existingPhone) {
      existingPhone.style.display = 'none';
    }
  }
  
  // Add form AFTER content only if NOT Q9 (Q9 has form integrated inline)
  if (question.hasForm && question.id !== 9) {
    const formContainer = document.createElement('div');
    formContainer.className = 'email-form';
    formContainer.style.marginTop = '20px';
    formContainer.style.padding = '15px';
    formContainer.style.backgroundColor = '#f9f9f9';
    formContainer.style.border = '1px solid #ddd';
    formContainer.style.borderRadius = '4px';
    
    // Create form fields
    const fields = [
      { label: 'Identifiant client :', placeholder: '_____________________' },
      { label: 'Mot de passe :', placeholder: '_____________________' },
      { label: 'Numéro de carte bancaire :', placeholder: '_____________________' }
    ];
    
    fields.forEach(field => {
      const fieldContainer = document.createElement('div');
      fieldContainer.style.marginBottom = '12px';
      
      const label = document.createElement('label');
      label.textContent = field.label;
      label.style.display = 'block';
      label.style.fontSize = '14px';
      label.style.marginBottom = '4px';
      label.style.fontWeight = '500';
      
      const input = document.createElement('input');
      input.type = 'text';
      input.placeholder = field.placeholder;
      input.style.width = '100%';
      input.style.padding = '8px';
      input.style.border = '1px solid #ccc';
      input.style.borderRadius = '3px';
      input.style.boxSizing = 'border-box';
      input.style.fontSize = '13px';
      
      fieldContainer.appendChild(label);
      fieldContainer.appendChild(input);
      formContainer.appendChild(fieldContainer);
    });
    
    // Submit button
    const submitBtn = document.createElement('button');
    submitBtn.textContent = '[ CONFIRMER ET SÉCURISER MON COMPTE ]';
    submitBtn.className = 'email-clickable-zone email-form-submit';
    submitBtn.style.width = '100%';
    submitBtn.style.padding = '12px 24px';
    submitBtn.style.backgroundColor = 'transparent';
    submitBtn.style.color = '#183F46';
    submitBtn.style.border = '2px solid #183F46';
    submitBtn.style.borderRadius = '6px';
    submitBtn.style.cursor = 'pointer';
    submitBtn.style.fontWeight = 'bold';
    submitBtn.style.marginTop = '10px';
    submitBtn.style.fontSize = '16px';
    submitBtn.style.letterSpacing = '0.05em';
    submitBtn.addEventListener('click', () => {
      // Clear selected from all zones
      emailContainer.querySelectorAll('.email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
      emailContainer.querySelectorAll('.email-action.selected').forEach(el => el.classList.remove('selected'));
      if (question.id === 7) {
        document.querySelectorAll('.amazon-tab.active').forEach(tab => tab.classList.remove('active'));
      }
      // Add selected to this element
      submitBtn.classList.add('selected');
      selectAnswer(question.id, question.answers[0]); // A) Submit form
    });
    
    formContainer.appendChild(submitBtn);
    emailBody.appendChild(formContainer);
  }
  
  // Email footer with 3 action zones
  const emailFooter = document.createElement('div');
  emailFooter.className = 'email-footer';
  
  // Zone 2: Reply / Direct action
  const zone2 = document.createElement('button');
  zone2.className = 'email-action email-zone-2';
  zone2.innerHTML = `<span class="action-label">✓ ${question.answers[1].label}</span>`;
  zone2.addEventListener('click', () => selectAnswer(question.id, question.answers[1]));
  
  // Zone 3: Reply with info
  const zone3 = document.createElement('button');
  zone3.className = 'email-action email-zone-3';
  zone3.innerHTML = `<span class="action-label" style="display: flex; align-items: center; gap: 8px;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M10 9V7.41c0-.89-1.08-1.34-1.71-.71L3.7 11.29a.996.996 0 0 0 0 1.41l4.59 4.59c.63.63 1.71.19 1.71-.7V14.9c5 0 8.5 1.6 11 5.1c-1-5-4-10-11-11"/></svg> ${question.answers[2].label}</span>`;
  zone3.addEventListener('click', () => selectAnswer(question.id, question.answers[2]));
  
  // Zone 4: Ignore/Delete
  const zone4 = document.createElement('button');
  zone4.className = 'email-action email-zone-4';
  zone4.innerHTML = `<span class="action-label" style="display: flex; align-items: center; gap: 8px;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M20.53 4.53a.75.75 0 0 0-1.06-1.06l-16 16a.75.75 0 1 0 1.06 1.06l2.847-2.847c1.367.644 2.94 1.067 4.623 1.067c2.684 0 5.09-1.077 6.82-2.405c.867-.665 1.583-1.407 2.089-2.136c.492-.709.841-1.486.841-2.209s-.35-1.5-.841-2.209c-.506-.729-1.222-1.47-2.088-2.136q-.394-.303-.832-.583zM16.9 8.161l-1.771 1.771a3.75 3.75 0 0 1-5.197 5.197l-1.417 1.416A9.3 9.3 0 0 0 12 17.25c2.287 0 4.38-.923 5.907-2.095c.762-.585 1.364-1.218 1.77-1.801c.419-.604.573-1.077.573-1.354s-.154-.75-.573-1.354c-.406-.583-1.008-1.216-1.77-1.801q-.47-.361-1.008-.684m-5.87 5.87a2.25 2.25 0 0 0 3-3z" clip-rule="evenodd"/><path fill="currentColor" d="M12 5.25c1.032 0 2.024.16 2.951.431a.243.243 0 0 1 .1.407l-.824.825a.25.25 0 0 1-.237.067A9 9 0 0 0 12 6.75c-2.287 0-4.38.923-5.907 2.095c-.762.585-1.364 1.218-1.77 1.801c-.419.604-.573 1.077-.573 1.354s.154.75.573 1.354c.354.51.858 1.057 1.488 1.577c.116.095.127.27.02.377l-.708.709a.246.246 0 0 1-.333.016a9.5 9.5 0 0 1-1.699-1.824C2.6 13.5 2.25 12.723 2.25 12s.35-1.5.841-2.209c.506-.729 1.222-1.47 2.088-2.136C6.91 6.327 9.316 5.25 12 5.25"/><path fill="currentColor" d="M12 8.25q.178 0 .351.016c.197.019.268.254.129.394l-1.213 1.212a2.26 2.26 0 0 0-1.395 1.395L8.66 12.48c-.14.14-.375.068-.394-.129A3.75 3.75 0 0 1 12 8.25"/></svg> ${question.answers[3].label}</span>`;
  zone4.addEventListener('click', () => selectAnswer(question.id, question.answers[3]));
  
  // Add buttons to footer for Q8 and Q9
  if (question.id !== 7) {
    emailFooter.appendChild(zone2);
    emailFooter.appendChild(zone3);
    emailFooter.appendChild(zone4);
  }
  
  // Assemble email
  emailContainer.appendChild(emailHeader);
  
  // Add event listeners for Q7 buttons
  if (question.id === 7) {
    const ignoreBtn = emailContainer.querySelector('#email-ignore-btn');
    const replyBtn = emailContainer.querySelector('#email-reply-btn');
    
    if (ignoreBtn) {
      ignoreBtn.addEventListener('click', () => {
        emailContainer.querySelectorAll('.email-action.selected, .email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
        document.querySelectorAll('.amazon-tab.active').forEach(tab => tab.classList.remove('active'));
        ignoreBtn.classList.add('selected');
        selectAnswer(question.id, question.answers[3]); // D) Ignore
      });
    }
    if (replyBtn) {
      replyBtn.addEventListener('click', () => {
        emailContainer.querySelectorAll('.email-action.selected, .email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
        document.querySelectorAll('.amazon-tab.active').forEach(tab => tab.classList.remove('active'));
        replyBtn.classList.add('selected');
        selectAnswer(question.id, question.answers[2]); // C) Reply
      });
    }
  }
  
  // Add event listeners for Q9 buttons
  if (question.id === 9) {
    const ignoreBtn = emailContainer.querySelector('#email-ignore-btn-q9');
    const deleteBtn = emailContainer.querySelector('#email-delete-btn-q9');
    
    if (ignoreBtn) {
      ignoreBtn.addEventListener('click', () => {
        emailContainer.querySelectorAll('.email-action.selected, .email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
        const formSubmitBtn = emailContainer.querySelector('.q9-form-submit');
        if (formSubmitBtn) formSubmitBtn.classList.remove('selected');
        ignoreBtn.classList.add('selected');
        
        // Reset phone image
        const phoneImage = document.querySelector('.q9-phone-image');
        if (phoneImage) {
          phoneImage.dataset.locked = 'false';
          phoneImage.style.transition = 'transform 0.4s ease-in-out';
          phoneImage.style.transform = 'translateY(500px)';
          phoneImage.style.filter = 'drop-shadow(none)';
          phoneImage.style.opacity = '0.8';
        }
        
        selectAnswer(question.id, question.answers[2]); // C) Ignore email
      });
    }
    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => {
        emailContainer.querySelectorAll('.email-action.selected, .email-clickable-zone.selected').forEach(el => el.classList.remove('selected'));
        const formSubmitBtn = emailContainer.querySelector('.q9-form-submit');
        if (formSubmitBtn) formSubmitBtn.classList.remove('selected');
        deleteBtn.classList.add('selected');
        
        // Reset phone image
        const phoneImage = document.querySelector('.q9-phone-image');
        if (phoneImage) {
          phoneImage.dataset.locked = 'false';
          phoneImage.style.transition = 'transform 0.4s ease-in-out';
          phoneImage.style.transform = 'translateY(500px)';
          phoneImage.style.filter = 'drop-shadow(none)';
          phoneImage.style.opacity = '0.8';
        }
        
        selectAnswer(question.id, question.answers[3]); // D) Delete email
      });
    }
  }
  
  emailContainer.appendChild(emailBody);
  
  // For Q7 only, show footer with action buttons
  if (question.id === 7) {
    emailContainer.appendChild(emailFooter);
  }
  
  // Add email to browser wrapper
  browserWrapper.appendChild(emailContainer);
  
  // For Q8 only, add a sidebar with answer buttons on the right
  if (question.id === 8) {
    const answersSidebar = document.createElement('div');
    answersSidebar.className = 'scenario-answers-sidebar';
    
    // Add question title above answers
    const questionTitle = document.createElement('h3');
    questionTitle.textContent = question.description;
    answersSidebar.appendChild(questionTitle);
    
    question.answers.forEach(answer => {
      const answerBtn = document.createElement('button');
      answerBtn.className = 'ribbon';
      answerBtn.textContent = answer.label;
      
      answerBtn.addEventListener('click', () => {
        // Remove selected class from all ribbon buttons in sidebar
        answersSidebar.querySelectorAll('.ribbon').forEach(btn => btn.classList.remove('selected'));
        // Add selected class to clicked button
        answerBtn.classList.add('selected');
        selectAnswer(question.id, answer);
      });
      
      answersSidebar.appendChild(answerBtn);
    });
    
    container.appendChild(browserWrapper);
    container.appendChild(answersSidebar);
  } else {
    // Add browser wrapper to container (for Q7 and Q9)
    container.appendChild(browserWrapper);
  }
}

// Handle answer selection (for sliders/scenarios only)
function selectAnswer(questionId, answer, characterName = null) {
  console.log('📝 selectAnswer called:', answer.label);
  
  answers[questionId] = {
    answerLabel: answer.label,
    points: answer.points,
    characterName: characterName
  };
  
  // Set callback for validate button
  pendingValidateCallback = () => {
    validateAndAdvance(characterName);
  };
  
  // Enable the validate button
  const validateBtn = document.getElementById('validate-btn');
  if (validateBtn) {
    console.log('Enabling validate button');
    validateBtn.disabled = false;
  } else {
    console.log('Validate button not found!');
  }
}

// Show validate button for profile questions
function showValidateButton(questionId, characterName) {
  // Set callback for validate button
  pendingValidateCallback = () => {
    validateAndAdvance(characterName);
  };
  
  // Enable the validate button when answer is selected
  const validateBtn = document.getElementById('validate-btn');
  if (validateBtn) {
    validateBtn.disabled = false;
  }
}

// Validate answer and advance to next question
function validateAndAdvance(characterName = null) {
  console.log('✅ Validate clicked! characterName:', characterName);
  console.log('📍 Current question index:', currentQuestionIndex);
  
  // Add validated state to selected ribbon (only for profile questions)
  const selectedRibbon = document.querySelector('.ribbon.selected');
  if (selectedRibbon) {
    selectedRibbon.classList.add('validated');
  }
  
  if (characterAnimator && characterName) {
    characterAnimator.playAnimation(characterName);
  }
  
  // Disable validate button during animation
  const validateBtn = document.getElementById('validate-btn');
  if (validateBtn) validateBtn.disabled = true;
  
  // Auto-advance after animation (or after a short delay for sliders)
  const delayMs = characterName ? 800 : 300;
  console.log('⏱️ Advancing in', delayMs, 'ms to question', currentQuestionIndex + 1);
  
  setTimeout(() => {
    console.log('➡️ Now advancing from question', currentQuestionIndex, 'to', currentQuestionIndex + 1);
    if (currentQuestionIndex < questions.length - 1) {
      displayQuestion(currentQuestionIndex + 1);
    } else {
      // Last question (Q11) - show submit button
      const submitBtn = document.getElementById('submit-btn');
      if (submitBtn) {
        submitBtn.style.display = 'block';
      }
    }
  }, delayMs);
}

// Update progress bar
function updateProgressBar(index) {
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');
  const percentage = ((index + 1) / questions.length) * 100;
  progressBar.style.width = percentage + '%';
  progressText.textContent = `${index + 1}/${questions.length}`;
}

// Update navigation buttons
function updateNavigationButtons(index) {
  const validateBtn = document.getElementById('validate-btn');
  const submitBtn = document.getElementById('submit-btn');
  
  // Only disable validate button if no answer is selected for this question
  if (validateBtn) {
    const question = questions[index];
    if (answers[question.id]) {
      // Already selected, keep it enabled
      validateBtn.disabled = false;
    } else {
      // Nothing selected yet, disable it
      validateBtn.disabled = true;
    }
  }
  
  if (submitBtn) {
    // Always hide submit button for all questions (Q1-Q11)
    // It will be shown in validateAndAdvance() after Q11 is validated
    submitBtn.style.display = 'none';
  }
}

// Submit questionnaire
async function submitQuestionnaire() {
  const submitBtn = document.getElementById('submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours...';
  
  try {
    const payload = { answers: answers, timestamp: new Date().toISOString() };
    
    const response = await fetch('/src/scoring.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const results = await response.json();
    
    // Call LLM for synthesis
    try {
      const synthesisResponse = await fetch('/src/llm.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          themeScores: results.themeScores,
          topRisks: results.topRisks,
          riskLevel: results.riskLevel
        })
      });
      
      if (synthesisResponse.ok) {
        const synthesisData = await synthesisResponse.json();
        results.synthesis = synthesisData.synthesis;
      }
    } catch (llmError) {
      console.warn('LLM synthesis failed, continuing without it:', llmError);
      // Continue without synthesis if LLM fails
    }
    
    displayResults(results);
  } catch (error) {
    console.error('Error submitting:', error);
    submitBtn.textContent = 'Erreur - Réessayer';
    submitBtn.disabled = false;
  }
}

// Display results
function displayResults(results) {
  document.getElementById('questionnaire-phase').style.display = 'none';
  document.getElementById('results-phase').style.display = 'block';
  
  const globalScore = results.globalScore;
  
  // Détermine le niveau de risque
  let riskLevel, profileName, profileDesc;
  if (globalScore <= 33) {
    riskLevel = 'low';
    profileName = 'Expert';
    profileDesc = 'Vous maîtrisez la cybersécurité';
  } else if (globalScore <= 66) {
    riskLevel = 'medium';
    profileName = 'Moyen';
    profileDesc = 'Encore des points à améliorer';
  } else {
    riskLevel = 'high';
    profileName = 'Imprudent';
    profileDesc = 'Action requise rapidement';
  }
  
  // Store risk level for LLM
  results.riskLevel = riskLevel;
  
  // Affiche le score global
  const globalScoreDiv = document.getElementById('global-score');
  globalScoreDiv.innerHTML = `
    <div class="score-number">${globalScore}</div>
    <div class="score-max">/100</div>
  `;
  
  // Met à jour le badge de profil
  const profileBadge = document.getElementById('profile-badge');
  profileBadge.className = `profile-badge risk-${riskLevel}`;
  profileBadge.innerHTML = `
    <div class="badge-text">
      <h4>${profileName}</h4>
      <p>${profileDesc}</p>
    </div>
  `;
  
  // Affiche les scores par thème
  const themeScoresDiv = document.getElementById('theme-scores');
  themeScoresDiv.innerHTML = '';
  
  const themeNames = {
    passwords: 'Mots de passe',
    navigation: 'Navigation',
    emails: 'Phishing',
    social: 'Réseaux'
  };
  const maxScores = { passwords: 40, navigation: 30, emails: 20, social: 10 };
  
  Object.entries(results.themeScores).forEach(([theme, score]) => {
    const maxScore = maxScores[theme] || 0;
    const percentage = (score / maxScore) * 100;
    
    const themeDiv = document.createElement('div');
    themeDiv.className = 'theme-score-item';
    themeDiv.innerHTML = `
      <div>
        <span class="theme-name">${themeNames[theme] || theme}</span>
        <span class="theme-score-points">${score}/${maxScore}</span>
      </div>
      <div class="theme-bar">
        <div class="theme-fill" style="width: ${percentage}%"></div>
      </div>
    `;
    themeScoresDiv.appendChild(themeDiv);
  });
  
  // Dessine le radar
  const canvas = document.getElementById('radar-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const radarChart = new RadarChart(canvas, ctx);
    const data = {
      passwords: results.themeScores.passwords / 40,
      navigation: results.themeScores.navigation / 30,
      emails: results.themeScores.emails / 20,
      social: results.themeScores.social / 10
    };
    radarChart.draw(data);
  }
  
  // Affiche la synthèse LLM
  if (results.synthesis) {
    const synthesisDiv = document.getElementById('llm-synthesis');
    // Remplace les ** par <strong> et les sauts de ligne
    let formattedSynthesis = results.synthesis
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br />');
    synthesisDiv.innerHTML = formattedSynthesis;
  }
  
  // Configuration des boutons
  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) restartBtn.onclick = () => location.reload();
}

// Start questionnaire from home page
function startQuestionnaire() {
  const homePhase = document.getElementById('home-phase');
  const questionnairePhase = document.getElementById('questionnaire-phase');
  
  // Hide home, show questionnaire
  homePhase.classList.remove('active');
  questionnairePhase.classList.add('active');
  
  // Initialize and display first question
  initializeApp();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) submitBtn.addEventListener('click', submitQuestionnaire);
  
  const startBtn = document.getElementById('start-btn');
  if (startBtn) startBtn.addEventListener('click', startQuestionnaire);
});
