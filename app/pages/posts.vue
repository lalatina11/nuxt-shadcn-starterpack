<script setup lang="ts">

import {Card} from "~/components/ui/card";

useSeoMeta({
  title: 'Nuxt | Posts',
  ogTitle: 'Nuxt | Posts',
  description: 'This is my amazing site, let me tell you all about it.',
  ogDescription: 'This is my amazing site, let me tell you all about it.',
  ogImage: 'https://example.com/image.png',
  twitterCard: 'summary_large_image',
})
const {data: response, pending: postsPending, error: postsError} = await useFetch('/api/posts')

</script>

<template>
  <h1>Hello it is /posts</h1>
  <main>
    <section v-if="postsError &&!postsPending">{{ postsError.message }}}</section>
    <section class="grid grid-cols-3 p-4 gap-3" v-else-if="postsPending&&!postsError"
             v-for="item in Array.from({length: 9}, (_, i) => i + 1)">
      <Card class="flex flex-col gap-3 p-3">
        <div class="w-full h-1 bg-zinc-500"/>
        <div class="w-full h-1 bg-zinc-500"/>
      </Card>
    </section>
    <section v-else-if="!response?.data.length">
      <span>No Post Data</span>
    </section>
    <section class="grid grid-cols-3 p-4 gap-3" v-else v-for="post in response.data"
             :key="post.id">
      <Card class="flex flex-col gap-3 p-3 bg-zinc-200/50 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 border border-zinc-500 shadow shadow-zinc-500">
        <span>{{ post.title }}</span>
        <span>{{ post.description }}</span>
      </Card>
    </section>
  </main>
</template>

