import { createFileRoute } from '@tanstack/react-router'
import Config from '../../config'
import path from 'path';
import { promises as fs } from 'fs';

export const Route = createFileRoute('/api/login_verify')({
  server: {
    handlers: {

      // POST
      POST: async ({ request }) => {
        console.log("# /api/login")
        const body = await request.json()
        console.log(body)
        const email = body.email;
        if (!email) {
          return Response.json({
            success: false,
            message: 'email = NONE',
            data: body,
          })
        }
        // 送信したいデータ
        const data = {
          email: email,
          otp: body.code
        };
        console.log("#data")
        console.log(data)
        try {
          console.log("url=", Config.EXTERNAL_API_URL)
          const response = await fetch(Config.EXTERNAL_API_URL + '/api/login/verify', {
            method: 'POST', // リクエストメソッドを指定
            headers: {
              'Content-Type': 'application/json' // JSONを送ることを伝える
            },
            body: JSON.stringify(data) // データをJSON文字列に変換
          });
          if (!response.ok) {
            const errMsg = await response.text();
            console.error('errMsg:', errMsg);
            throw new Error(`HTTPエラー! ステータス: ${response.status}`);
          }
          // 返ってきたJSONデータを解析
          const result = await response.json();
          console.log('成功:', result);
          return Response.json({
            success: true,
            message: 'INSERT OK',
            data: result,
          })          
        } catch (error) {
          console.error('エラーが発生しました:', error);
          return Response.json({
            success: false,
            message: 'エラーが発生しました: '+ error,
            data: body,
          })          
        }        
        return Response.json({
          success: true,
          message: 'LOGIN OK',
          data: body,
        })
      },

    },
  },
})