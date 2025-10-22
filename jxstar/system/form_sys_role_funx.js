Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
		var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'数据权限SQL', name:'sys_user_funx__ext_sql', anchor:'100%', height:180, maxLength:500},
					{xtype:'textfield', fieldLabel:'显示子功能ID', name:'sys_user_funx__ext_subid', anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'功能ID', name:'sys_user_funx__fun_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'设置ID', name:'sys_user_funx__user_funx_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'角色功能ID', name:'sys_user_funx__role_fun_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'用户ID', name:'sys_user_funx__user_id', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'sys_role_funx'
	};

	
	
	
	return new Jxstar.FormNode(config);
}