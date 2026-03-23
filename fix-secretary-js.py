import re

with open('public/static/secretary.js', 'r') as f:
    content = f.read()

voice_settings_html = """
      // VOICE AND LLM SETTINGS (ADVANCED)
      '<div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">' +
        '<h3 class="font-bold text-gray-800 text-lg mb-1"><span class="inline-flex items-center justify-center w-7 h-7 bg-amber-500 text-white rounded-full text-sm font-bold mr-2"><i class="fas fa-sliders-h text-xs"></i></span>Advanced Voice & AI Settings</h3>' +
        '<p class="text-gray-500 text-sm mb-4 ml-9">Fine-tune the voice and AI behavior of your secretary</p>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ml-9">' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Voice Speed (0.5 - 2.0)</label><input type="number" step="0.1" min="0.5" max="2.0" id="vsSpeed" value="' + (c.voice_speed || 1.0) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Pause Before Reply (ms)</label><input type="number" step="100" min="0" max="5000" id="vsPause" value="' + (c.voice_pause_ms !== undefined ? c.voice_pause_ms : 800) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Voice Provider</label><select id="vsProvider" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"><option value="openai"' + (c.voice_provider === 'openai' ? ' selected' : '') + '>OpenAI</option><option value="elevenlabs"' + (c.voice_provider === 'elevenlabs' ? ' selected' : '') + '>ElevenLabs</option><option value="cartesia"' + (c.voice_provider === 'cartesia' ? ' selected' : '') + '>Cartesia</option></select></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">LLM Model</label><select id="vsLlmModel" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"><option value="gpt-4o-mini"' + (c.llm_model === 'gpt-4o-mini' ? ' selected' : '') + '>GPT-4o Mini</option><option value="gpt-4o"' + (c.llm_model === 'gpt-4o' ? ' selected' : '') + '>GPT-4o</option><option value="claude-3.5-sonnet"' + (c.llm_model === 'claude-3.5-sonnet' ? ' selected' : '') + '>Claude 3.5 Sonnet</option></select></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Voice Stability (0-1)</label><input type="number" step="0.1" min="0" max="1" id="vsStability" value="' + (c.voice_stability || 0.5) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Voice Similarity (0-1)</label><input type="number" step="0.1" min="0" max="1" id="vsSimilarity" value="' + (c.voice_similarity || 0.75) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">STT Provider</label><select id="vsSttProvider" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"><option value="deepgram"' + (c.stt_provider === 'deepgram' ? ' selected' : '') + '>Deepgram</option><option value="whisper"' + (c.stt_provider === 'whisper' ? ' selected' : '') + '>Whisper</option></select></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Endpointing (ms)</label><input type="number" step="50" min="100" max="2000" id="vsEndpointing" value="' + (c.endpointing_ms || 300) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">Interruption Threshold (0-1)</label><input type="number" step="0.1" min="0" max="1" id="vsInterruption" value="' + (c.interruption_threshold || 0.5) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">LLM Temperature (0-2)</label><input type="number" step="0.1" min="0" max="2" id="vsTemperature" value="' + (c.llm_temperature || 0.7) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div><label class="block text-xs font-semibold text-gray-600 mb-1">LLM Max Tokens</label><input type="number" step="50" min="50" max="2000" id="vsMaxTokens" value="' + (c.llm_max_tokens || 200) + '" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400"></div>' +
          '<div class="col-span-1 md:col-span-2 lg:col-span-1 flex items-end"><button onclick="secSaveConfig()" class="w-full px-6 py-2 bg-amber-500 text-white rounded-lg font-semibold text-sm hover:bg-amber-600 transition-all shadow"><i class="fas fa-save mr-2"></i>Save Advanced Settings</button></div>' +
        '</div>' +
      '</div>' +
"""

save_payload_additions = """
          voice_speed: parseFloat(document.getElementById('vsSpeed')?.value || 1.0),
          voice_pause_ms: parseInt(document.getElementById('vsPause')?.value || 800),
          voice_provider: document.getElementById('vsProvider')?.value || 'openai',
          llm_model: document.getElementById('vsLlmModel')?.value || 'gpt-4o-mini',
          voice_stability: parseFloat(document.getElementById('vsStability')?.value || 0.5),
          voice_similarity: parseFloat(document.getElementById('vsSimilarity')?.value || 0.75),
          stt_provider: document.getElementById('vsSttProvider')?.value || 'deepgram',
          endpointing_ms: parseInt(document.getElementById('vsEndpointing')?.value || 300),
          interruption_threshold: parseFloat(document.getElementById('vsInterruption')?.value || 0.5),
          llm_provider: document.getElementById('vsLlmModel')?.value?.includes('claude') ? 'anthropic' : 'openai',
          llm_temperature: parseFloat(document.getElementById('vsTemperature')?.value || 0.7),
          llm_max_tokens: parseInt(document.getElementById('vsMaxTokens')?.value || 200),
"""

if '// STEP 2: Directories' in content:
    content = content.replace('// STEP 2: Directories', voice_settings_html + '\n      // STEP 2: Directories')

if 'answering_email_notify: document.getElementById(\'answeringEmail\')?.checked ? 1 : 0,' in content:
    content = content.replace('answering_email_notify: document.getElementById(\'answeringEmail\')?.checked ? 1 : 0,', 'answering_email_notify: document.getElementById(\'answeringEmail\')?.checked ? 1 : 0,\n' + save_payload_additions)

with open('public/static/secretary.js', 'w') as f:
    f.write(content)
