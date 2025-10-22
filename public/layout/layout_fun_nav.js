/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
 
/**
 * 功能导航布局。
 * 
 * @author TonyTan
 * @version 1.0, 2021-01-27
 */

Jxstar.currentPage = function(define, pageParam) {
	if (!pageParam) pageParam = {};
	if (define == null) {
		JxHint.alert('define param define is null!');
		return;
	}

	//创建功能导航布局
	var funLayout = new Ext.Panel({
		border:false,
		layout:'border',
		items:[{
			region:'north',
			height:130,
			layout:'fit',
			split:true,
			border:false,
			items: [{id:'div_fun_steps'}]
		},{
			region:'center',
			layout:'fit',
			border:false
		}]
	});
	
	var stepHtml = function(d) {
		var html = 
		'<li data-step="1" data-id="'+d.funid+'" class="'+d.cls+'" onclick="JxUtil._clickStep(this);">'+
			'<span class="step">'+d.index+'</span>'+
			'<span class="title">'+d.title+'</span>'+
		'</li>';
		return html;
	};
	
	var openFun = function(funid) {
		var ct = funLayout.getComponent(1);
		ct.removeAll(true);
		
		if (funid == 'store_in') {
			var param = {
				showType: 'form',
				whereSql: 'store_in.in_id = ?',
				whereValue: 'jxstar-131-9701',
				whereType: 'string'
			};
			Jxstar.createPage(funid, 'layout', ct, param);
		} else {
			Jxstar.createPage(funid, 'layout', ct, pageParam);
		}
		
	};
	
	JxUtil._clickStep = function(t){
		//处理当前点击样式
		var ul = Ext.fly(t).parent('ul.steps');
		var li = ul.query('li.active')[0];
		Ext.fly(li).removeClass('active');
		Ext.fly(t).addClass('active');
		
		var funid = t.getAttribute('data-id');
		
		openFun(funid);
	};
	
	var updateSteps = function() {
		//var params = 'funid=wf_temp_node&eventcode=tmpshown&check_funid='+funId+'&data_id='+dataId;
		var endcall = function(data) {
			if (Ext.isEmpty(data)) return;
			
			var html = '<ul class="steps" style="margin-left: 0">';
			var step = Ext.get('div_fun_steps');
			for (var i = 0; i < data.length; i++) {
				var d = data[i];
				d.index = i+1;
				
				html += stepHtml(d);
			}
			html += '</ul>';
			
			step.update(html);
			
			openFun('sys_sign_dept');
		};
		var data = [
			{title:'计划阶段', funid:'store_in', cls:''},
			{title:'立项阶段', funid:'sys_user', cls:''},
			{title:'招标阶段', funid:'sys_sign_dept', cls:'active'},
			{title:'合同阶段', funid:'sys_sign_user', cls:''},
			{title:'付款阶段', funid:'store_mat', cls:''}
		];
		endcall(data);
		//发送请求
		//Request.postRequest(params, endcall);
	};
	JxUtil.delay(200, updateSteps);
	
	return funLayout;
}