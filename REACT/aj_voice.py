import speech_recognition as sr
import pyttsx3
import openai
import webbrowser
import datetime

# SET YOUR API KEY
openai.api_key = "YOUR_API_KEY"

engine = pyttsx3.init()
engine.setProperty('rate', 175)

# Try to set female voice
voices = engine.getProperty('voices')
for voice in voices:
    if "female" in voice.name.lower() or "zira" in voice.name.lower():
        engine.setProperty('voice', voice.id)
        break

recognizer = sr.Recognizer()

def speak(text):
    print("AJ:", text)
    engine.say(text)
    engine.runAndWait()


def listen():
    with sr.Microphone() as source:
        recognizer.adjust_for_ambient_noise(source)
        print("Listening...")
        audio = recognizer.listen(source)
        
    try:
        command = recognizer.recognize_google(audio)
        print("You:", command)
        return command.lower()
    except:
        return ""


def ask_ai(prompt):
    response = openai.ChatCompletion.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are AJ, a smart, friendly female AI assistant. Speak naturally, slightly warm and conversational."},
            {"role": "user", "content": prompt}
        ]
    )
    return response['choices'][0]['message']['content']


def handle_command(command):
    if "time" in command:
        now = datetime.datetime.now().strftime("%H:%M")
        speak(f"The time is {now}")

    elif "open youtube" in command:
        webbrowser.open("https://youtube.com")
        speak("Opening YouTube for you")

    elif "open google" in command:
        webbrowser.open("https://google.com")
        speak("Opening Google")

    elif "exit" in command or "stop" in command:
        speak("Alright, shutting down. Talk to you soon.")
        exit()
    else:
        reply = ask_ai(command)
        speak(reply)


def main():
    speak("Hi, I am AJ. I'm ready when you are.")

    while True:
        command = listen()

        if "aj" in command:  # wake word
            speak("Yes?")
            command = listen()
            handle_command(command)


if __name__ == "__main__":
    main()        