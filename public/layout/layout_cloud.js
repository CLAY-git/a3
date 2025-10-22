/*!
 * Copyright 2011-2016 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.com
 */
  
/**
 * 常用云功能布局；双击表格记录后切换到表单页面
 * 
 * @author TonyTan
 * @version 1.0, 2016-04-08
 */
 
Jxstar.currentPage = function(define, pageParam) {
	if (!pageParam) pageParam = {};
	var funid = define.nodeid;
	//是否快速新建、是否直接打开form页面
	var isfast = false, isform = false, hasform = false;
	if (define.formpage.length > 0) {
		hasform = true;
		if (pageParam.isfast) isfast = true;
		if (pageParam.showType == 'form') isform = true;
	}
	//处理审批页面类型
	var ischeck = (pageParam.pageType == 'check');
	
	var items = [{pagetype:'fungrid', layout:'fit', border:false}];
	
	var layout = new Ext.Panel({
		id:'cloud_fun_'+funid,
		label: define.nodetitle,
		layout:'card',
		border:false,
		activeItem:0,
		items:items,
		listeners: {destroy:function(){
			delete JxCloud.apps[funid];
		}}
	});
	layout.ischeck = ischeck;
	
	//标签为云布局功能
	define.isCloud = true;
	
	//保存功能对象到管理器中
	JxCloud.apps[funid] = layout;
	
	if (isfast || isform) {
		var ptype = ischeck ? 'chkform' : 'form';
		layout.isfast = isfast;//新增时才执行新增方法
		layout.showType = ptype;//在JxCloud中使用，避免明细数据重复加载
		var fparam = Ext.apply({}, pageParam);//复制一个参数，避免pageType混淆
		fparam.pageType = ptype;
		//为支持主tab对象，采用动态加载；影响 JxCloud.showForm 方法。
		fparam.layoutCall = function(page) {
			//显示为主tab对象
			if (define.isFormTab) {
				//插入子表Tab头部的内容
				var header = page.formNode.config.subTabHeader;
				//form用tabpanel控件显示
				layout.add(JxCloud.formMainTab(funid, page, header));
			} else {
				layout.add({
					pagetype:'funform',
					layout:'fit',//固定填充后，form内部才能滚动
					border:false,
					items:[page]
				});
			}
			//激活form页面显示
			layout.getLayout().setActiveItem(1);
		};
		Jxstar.createPage(funid, 'formpage', null, fparam);
		
		pageParam.showCall = function(page){
			//此方法用于实现快速显示form的效果；审批表单通过JxUtil.showCheckData方法参数，自动切换到form
			if (!ischeck && page.gridNode) page.gridNode.event.create();
		};
	}
	//pageType可能是imptype类型
	pageParam.pageType = (ischeck) ? 'chkgrid' : (pageParam.pageType||'grid');
	Jxstar.createPage(funid, 'gridpage', layout.getComponent(0), pageParam);
	
	return layout;
};
