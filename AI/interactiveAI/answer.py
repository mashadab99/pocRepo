import openai

def get_answer(question):
    openai.api_key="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"

    print("Your question is \n"+question)

    chat_completion = openai.ChatCompletion.create(model="gpt-3.5-turbo", messages=[{"role": "user", "content": question}])

    answer=chat_completion.choices[0].message.content

    print("Your answer is \n"+answer)

    return answer