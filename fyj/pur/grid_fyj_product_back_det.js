Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_product_back_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_product_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'fyj_product_back_det__fyj_product_size',type:'string'}},
	{col:{header:'单位', width:44, sortable:true}, field:{name:'fyj_product_back_det__fyj_unit',type:'string'}},
	{col:{header:'*退货数量', width:70, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_back_det__fyj_back_num',type:'float'}},
	{col:{header:'*单价', width:58, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_back_det__fyj_price',type:'float'}},
	{col:{header:'退货金额', width:61, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_back_det__fyj_money',type:'float'}},
	{col:{header:'是否对账', width:100, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_back_det__fyj_is_account',type:'string'}},
	{col:{header:'备注', width:266, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_back_det__fyj_det_memo',type:'string'}},
	{col:{header:'采购入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_in_id',type:'string'}},
	{col:{header:'采购订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_order_det_id',type:'string'}},
	{col:{header:'采购入库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_in_det_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_det_id',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_back_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_back_det__fyj_product_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_back_det'
	};
	
	config.param.substat = true;

	config.initpage = function(gridNode){
    Request.loadJS('/public/data/RuleData.js');
		var grid = gridNode.page;
		var event = gridNode.event;
		//表格编辑后事件
		grid.on('afteredit', function(e) {
            if(e.field =='fyj_product_back_det__fyj_back_num' || e.field =='fyj_product_back_det__fyj_price'){
                var fyj_back_num = e.record.get('fyj_product_back_det__fyj_back_num')//退货数量
                var fyj_price = e.record.get('fyj_product_back_det__fyj_price')//单价
                console.log(fyj_back_num+":"+fyj_price);
                if(parseFloat(fyj_back_num)<=0){
                        JxHint.alert("退货数量填写有误");
                        e.record.set('fyj_product_back_det__fyj_back_num','');//退货数量
                        return false;
                    }else{
                        e.record.set('fyj_product_back_det__fyj_money',parseFloat(fyj_back_num)*parseFloat(fyj_price));
                    } 
            } 
		});
};
		
	return new Jxstar.GridNode(config);
}