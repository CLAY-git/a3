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
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'品牌', name:'store_indet__pina', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'型号', name:'store_mat__mat_size', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', decimalPrecision:6, fieldLabel:'入库数量', name:'store_indet__in_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'textfield', fieldLabel:'货位', name:'store_indet__local_code', anchor:'100%', maxLength:20},
					{xtype:'hidden', fieldLabel:'物资ID', name:'store_indet__mat_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'物资编码', name:'store_mat__mat_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:20, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"store_mat", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"", "targetField":"", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"1", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"","fieldName":"store_mat.mat_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_store_indet_form');
						}},
					{xtype:'textfield', fieldLabel:'单位', name:'store_mat__mat_unit', readOnly:true, anchor:'100%', maxLength:10},
					{xtype:'numberfield', fieldLabel:'单价(元)', name:'store_mat__mat_price', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'主键', name:'store_indet__indet_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'物资名称', name:'store_indet__mat_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('store_indet', combo, 'node_store_indet_form');
						}}},
					{xtype:'datetimefield', fieldLabel:'入库日期', name:'store_indet__in_date', format:'Y-m-d H:i:s', anchor:'100%'},
					{xtype:'numberfield', renderer:JxUtil.formatMoney(2), fieldLabel:'入库金额', name:'store_indet__in_money', anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'入库单ID', name:'store_indet__in_id', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'store_indet'
	};

	config.param.formWidth = '100%';

	config.eventcfg = {
	//初始化页面数据
	initOther : function() {
		var subform = this.form;

        var subgrid = subform.myGrid;
        if (subgrid) {
            var pform = JxUtil.getParentForm(subgrid);
            if (pform) {
            	var incode = pform.get('store_in__in_code');
            	alert('incode='+incode);
            }
        }
    }
}
	
	return new Jxstar.FormNode(config);
}