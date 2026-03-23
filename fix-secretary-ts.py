import re

with open('roofreporter-ai-good-copy/src/routes/secretary.ts', 'r') as f:
    content = f.read()

# Replace destructuring
destructuring_target = "    full_service_area, full_email_from_name, full_email_signature,"
destructuring_replacement = "    full_service_area, full_email_from_name, full_email_signature,\n    // Voice & LLM Settings\n    voice_speed, voice_pause_ms, voice_provider, llm_model,\n    voice_stability, voice_similarity, stt_provider, endpointing_ms,\n    interruption_threshold, llm_provider, llm_temperature, llm_max_tokens,"

if destructuring_target in content:
    content = content.replace(destructuring_target, destructuring_replacement)

# Replace update
update_target = "          full_service_area = ?, full_email_from_name = ?, full_email_signature = ?,\n          updated_at = datetime('now')"
update_replacement = "          full_service_area = ?, full_email_from_name = ?, full_email_signature = ?,\n          voice_speed = ?, voice_pause_ms = ?, voice_provider = ?, llm_model = ?,\n          voice_stability = ?, voice_similarity = ?, stt_provider = ?, endpointing_ms = ?,\n          interruption_threshold = ?, llm_provider = ?, llm_temperature = ?, llm_max_tokens = ?,\n          updated_at = datetime('now')"

if update_target in content:
    content = content.replace(update_target, update_replacement)

# Replace update binds
update_binds_target = "        full_service_area || '', full_email_from_name || '', full_email_signature || '',\n        customerId"
update_binds_replacement = "        full_service_area || '', full_email_from_name || '', full_email_signature || '',\n        voice_speed ?? 1.0, voice_pause_ms ?? 800, voice_provider || 'openai', llm_model || 'gpt-4o-mini',\n        voice_stability ?? 0.5, voice_similarity ?? 0.75, stt_provider || 'deepgram', endpointing_ms ?? 300,\n        interruption_threshold ?? 0.5, llm_provider || 'openai', llm_temperature ?? 0.7, llm_max_tokens ?? 200,\n        customerId"

if update_binds_target in content:
    content = content.replace(update_binds_target, update_binds_replacement)

# Replace insert target
insert_target = "          full_service_area, full_email_from_name, full_email_signature\n        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
insert_replacement = "          full_service_area, full_email_from_name, full_email_signature,\n          voice_speed, voice_pause_ms, voice_provider, llm_model,\n          voice_stability, voice_similarity, stt_provider, endpointing_ms,\n          interruption_threshold, llm_provider, llm_temperature, llm_max_tokens\n        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"

if insert_target in content:
    content = content.replace(insert_target, insert_replacement)

# Replace insert binds
insert_binds_target = "        full_service_area || '', full_email_from_name || '', full_email_signature || ''\n      ).run()"
insert_binds_replacement = "        full_service_area || '', full_email_from_name || '', full_email_signature || '',\n        voice_speed ?? 1.0, voice_pause_ms ?? 800, voice_provider || 'openai', llm_model || 'gpt-4o-mini',\n        voice_stability ?? 0.5, voice_similarity ?? 0.75, stt_provider || 'deepgram', endpointing_ms ?? 300,\n        interruption_threshold ?? 0.5, llm_provider || 'openai', llm_temperature ?? 0.7, llm_max_tokens ?? 200\n      ).run()"

if insert_binds_target in content:
    content = content.replace(insert_binds_target, insert_binds_replacement)

with open('roofreporter-ai-good-copy/src/routes/secretary.ts', 'w') as f:
    f.write(content)
