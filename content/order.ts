// Only link a feature to source after GitHub reports a matching public repository.
export const publicProjects = ['choreograph','retrosum','bagged','roomedy','screenpilot','clipbuilder','retailor']
export const stacks:Record<string,string[]> = {
  choreograph:['Python','FastAPI','OpenAI'],
  retrosum:['Next.js','TypeScript','OpenAI'],
  bagged:['WordPress','Elementor'],
  roomedy:['Three.js','Next.js','Express'],
  screenpilot:['Next.js','OpenAI','ElevenLabs'],
  clipbuilder:['Gemini','Remotion','FFmpeg'],
  retailor:['TypeScript','Express','Stripe']
}
