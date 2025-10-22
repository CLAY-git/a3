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
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'产品名称', name:'base_product_info__product_name', anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'主键', name:'base_product_info__info_id', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'产品规格', name:'base_product_info__product_size', anchor:'100%', maxLength:50}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'base_product_info'
	};

	
	
	
	return new Jxstar.FormNode(config);
}