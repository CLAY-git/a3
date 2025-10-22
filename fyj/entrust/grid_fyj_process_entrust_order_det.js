Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:148, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:174, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:50, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_unit',type:'string'}},
	{col:{header:'生产单号', width:172, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_work_code',type:'string'}},
	{col:{header:'工序名称', width:147, sortable:true}, field:{name:'fyj_process_entrust_order_det__fyj_process_name',type:'string'}},
	{col:{header:'*委外数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_money',type:'float'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_process_entrust_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'委外状态', width:100, sortable:true, hidden:true, defaultval:'1'}, field:{name:'fyj_process_entrust_order_det__fyj_entrust_state',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_order_det__fyj_src_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_order_det__fyj_process_id',type:'string'}},
	{col:{header:'委外id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_order_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_order_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_order_det__fyj_product_id',type:'string'}},
	{col:{header:'未委外数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_not_num',type:'float'}},
	{col:{header:'已委外数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_not_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_order_det__fyj_yet_money',type:'float'}},
	{col:{header:'备注', width:156, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_process_entrust_order_det__fyj_det_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_process_entrust_order_det'
	};
	
	config.param.substat = true;

	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_process_entrust_order_det__fyj_num'||e.field == 'fyj_process_entrust_order_det__fyj_price') {
            var fyj_num = e.record.get('fyj_process_entrust_order_det__fyj_num'); //入库数量
			var fyj_price = e.record.get('fyj_process_entrust_order_det__fyj_price'); //单价
			if (!fyj_num || fyj_num.length <= 0||parseFloat(fyj_num) <= 0) {
				e.record.set('fyj_process_entrust_order_det__fyj_num', '0');
				fyj_num = e.record.get('fyj_process_entrust_order_det__fyj_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_process_entrust_order_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_process_entrust_order_det__fyj_price'); //采购数量
			}
			e.record.set('fyj_process_entrust_order_det__fyj_not_num', fyj_num);
			e.record.set('fyj_process_entrust_order_det__fyj_money', parseFloat(fyj_num) * parseFloat(fyj_price));
        }
    });
    
    event.on('beforecreate', function(ge){
        var myGrid = this.grid;
        var record = myGrid.store.getAt(0);
        var pf = JxUtil.getParentForm(myGrid);
        var delivery_date =  pf.get('fyj_process_entrust_order__fyj_delivery_date');        
		if(delivery_date!=null||delivery_date.length>0){
            record.set('fyj_process_entrust_order_det__fyj_delivery_date', delivery_date);
        }
    });
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_work_code = record.get('fyj_process_entrust_order_det__fyj_work_code');
    console.log(fyj_work_code);
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showWorkCode( \'1\',\'' + fyj_work_code + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_order_det__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
		
	return new Jxstar.GridNode(config);
}